export const DAILY_CAP = 120;

export const AWARDS = {
  trade_importado: 10,
  trade_manual: 2,
  plan: 20,
  mision: 15,
  quiz: 40,
  racha: 5,
};

export function todayET(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now);
}

export function levelFor(xp) {
  return Math.floor(Math.max(0, xp) / 100) + 1;
}

export function xpIntoLevel(xp) {
  return Math.max(0, xp) % 100;
}

export function daysBetween(from, to) {
  const a = Date.parse(`${from}T12:00:00Z`);
  const b = Date.parse(`${to}T12:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.round((b - a) / 86400000);
}

export function dayOf(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return todayET(date);
}

export function xpUsedOn(state, day) {
  return state.xpEvents.reduce((sum, event) => (event.day === day ? sum + event.awarded : sum), 0);
}

export function blankState() {
  return {
    v: 1,
    xp: 0,
    level: 1,
    streak: 0,
    streakFreezes: 0,
    lastActiveOn: null,
    freezesGranted: [],
    missionClaimedOn: null,
    lessons: [],
    plans: [],
    trades: [],
    xpEvents: [],
    quizzes: [],
    loadout: null,
  };
}

export function isLocked(plan, trades) {
  if (!plan) return false;
  if (plan.locked_at) return true;
  return trades.some((trade) => Date.parse(trade.entry_at) >= Date.parse(plan.created_at));
}

export function openPlan(state) {
  return [...state.plans].reverse().find((plan) => !isLocked(plan, state.trades)) || null;
}

export function passedVolume(state, volume) {
  return state.quizzes.some((quiz) => quiz.volume === volume && quiz.passed);
}

export function volumeUnlocked(state, volume) {
  if (volume === 1) return true;
  return passedVolume(state, volume - 1);
}

export function countsInMark(trade) {
  return trade.tier === 'importado' && !trade.sim;
}

export function award(state, kind, day, ref, nowIso) {
  const xp = AWARDS[kind] ?? 0;
  const room = Math.max(0, DAILY_CAP - xpUsedOn(state, day));
  const awarded = Math.min(xp, room);
  state.xpEvents.push({
    id: crypto.randomUUID(),
    kind,
    xp,
    awarded,
    day,
    ref: ref || '',
    at: nowIso,
  });
  state.xp += awarded;
  state.level = levelFor(state.xp);
  return awarded;
}

export function touchStreak(state, day) {
  if (!day) return { usedFreeze: false };
  if (state.lastActiveOn === day) return { usedFreeze: false };
  let usedFreeze = false;
  if (!state.lastActiveOn) {
    state.streak = 1;
  } else {
    const gap = daysBetween(state.lastActiveOn, day);
    if (gap === 1) state.streak += 1;
    else if (gap === 2 && state.streakFreezes > 0) {
      state.streakFreezes -= 1;
      state.streak += 1;
      usedFreeze = true;
    } else if (gap != null && gap > 0) state.streak = 1;
  }
  state.lastActiveOn = day;
  for (const mark of [7, 30, 100]) {
    if (state.streak >= mark && !state.freezesGranted.includes(mark) && state.streakFreezes < 3) {
      state.streakFreezes += 1;
      state.freezesGranted.push(mark);
    }
  }
  return { usedFreeze };
}

export function streakBonus(state, day, nowIso) {
  if (![7, 30, 100].includes(state.streak)) return 0;
  const ref = `racha-${state.streak}`;
  if (state.xpEvents.some((event) => event.ref === ref)) return 0;
  return award(state, 'racha', day, ref, nowIso);
}

function planMatches(plan, trade) {
  if (!plan) return false;
  if (Date.parse(plan.created_at) > Date.parse(trade.entry_at)) return false;
  const instrument = fold(plan.instrument);
  const symbol = fold(trade.symbol);
  const instrumentOk = instrument.length >= 2 && (symbol.includes(instrument) || instrument.includes(symbol.slice(0, 3)));
  const biasOk = plan.bias === 'neutral'
    || (plan.bias === 'alcista' && trade.side === 'long')
    || (plan.bias === 'bajista' && trade.side === 'short');
  return instrumentOk && biasOk;
}

function priorPlan(state, entryAt) {
  return [...state.plans]
    .filter((plan) => Date.parse(plan.created_at) <= Date.parse(entryAt))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0] || null;
}

export function lockPlans(state, nowIso) {
  for (const plan of state.plans) {
    if (!plan.locked_at && isLocked(plan, state.trades)) plan.locked_at = nowIso;
  }
}

export function isDupe(trades, row) {
  return trades.some((trade) => trade.source === row.source && trade.fill_id === row.fill_id);
}

export function addTrades(state, rows, nowIso) {
  if (rows.some((row) => row.tier === 'verificado')) {
    return { accepted: [], dupes: [], awarded: 0, error: 'La verificación por broker no está disponible en esta fase.' };
  }
  const accepted = [];
  const dupes = [];
  for (const row of rows) {
    if (isDupe(state.trades, row) || isDupe(accepted, row)) {
      dupes.push(row.fill_id);
      continue;
    }
    const plan = priorPlan(state, row.entry_at);
    const trade = {
      ...row,
      id: crypto.randomUUID(),
      followed_plan: planMatches(plan, row),
      plan_id: plan?.id || null,
      created_at: nowIso,
    };
    accepted.push(trade);
  }
  if (!accepted.length) return { accepted, dupes, awarded: 0 };
  state.trades.push(...accepted);
  lockPlans(state, nowIso);
  const day = todayET(new Date(nowIso));
  touchStreak(state, day);
  let awarded = 0;
  for (const trade of accepted) {
    const kind = trade.tier === 'manual' ? 'trade_manual' : 'trade_importado';
    awarded += award(state, kind, day, trade.fill_id, nowIso);
  }
  streakBonus(state, day, nowIso);
  return { accepted, dupes, awarded };
}

export function savePlan(state, input, nowIso) {
  const day = todayET(new Date(nowIso));
  const current = openPlan(state);
  if (current) {
    current.instrument = input.instrument;
    current.bias = input.bias;
    current.entry_idea = input.entry_idea;
    current.stop_idea = input.stop_idea;
    current.target_idea = input.target_idea;
    current.risk_r = input.risk_r;
    current.reason = input.reason;
    return { plan: current, awarded: 0, edited: true };
  }
  const plan = {
    id: crypto.randomUUID(),
    instrument: input.instrument,
    bias: input.bias,
    entry_idea: input.entry_idea,
    stop_idea: input.stop_idea,
    target_idea: input.target_idea,
    risk_r: input.risk_r,
    reason: input.reason,
    created_at: nowIso,
    locked_at: null,
  };
  state.plans.push(plan);
  touchStreak(state, day);
  const already = state.xpEvents.some((event) => event.kind === 'plan' && event.day === day);
  const awarded = already ? 0 : award(state, 'plan', day, plan.id, nowIso);
  streakBonus(state, day, nowIso);
  return { plan, awarded, edited: false };
}

export function recordQuiz(state, { volume, score, passed, answers }, nowIso) {
  const day = todayET(new Date(nowIso));
  const alreadyPassed = passedVolume(state, volume);
  state.quizzes.push({
    id: crypto.randomUUID(),
    volume,
    score,
    passed,
    answers,
    at: nowIso,
  });
  touchStreak(state, day);
  let awarded = 0;
  if (passed && !alreadyPassed) awarded = award(state, 'quiz', day, `quiz-${volume}`, nowIso);
  streakBonus(state, day, nowIso);
  return { awarded, firstPass: passed && !alreadyPassed };
}

export function markLesson(state, volume, lesson, nowIso) {
  const day = todayET(new Date(nowIso));
  const exists = state.lessons.some((item) => item.volume === volume && item.lesson === lesson && item.on === day);
  if (!exists) state.lessons.push({ volume, lesson, on: day });
  touchStreak(state, day);
  streakBonus(state, day, nowIso);
}

export function missionStatus(state, now = new Date()) {
  const day = todayET(now);
  const plan = state.plans.some((item) => dayOf(item.created_at) === day);
  const trade = state.trades.some((item) => dayOf(item.created_at) === day);
  const lesson = state.lessons.some((item) => item.on === day);
  return {
    day,
    plan,
    trade,
    lesson,
    done: plan && trade && lesson,
    claimed: state.missionClaimedOn === day,
  };
}

export function claimMission(state, nowIso) {
  const status = missionStatus(state, new Date(nowIso));
  if (!status.done) return { error: 'Todavía faltan partes de la misión de hoy.', awarded: 0 };
  if (status.claimed) return { error: 'La misión de hoy ya está reclamada.', awarded: 0 };
  state.missionClaimedOn = status.day;
  const awarded = award(state, 'mision', status.day, `mision-${status.day}`, nowIso);
  return { error: '', awarded };
}

export function markSummary(state) {
  const imported = state.trades.filter(countsInMark);
  const manual = state.trades.filter((trade) => trade.tier === 'manual');
  const sim = state.trades.filter((trade) => trade.sim && trade.tier !== 'manual');
  const followed = imported.filter((trade) => trade.followed_plan).length;
  return {
    imported: imported.length,
    manual: manual.length,
    sim: sim.length,
    followed,
    verified: 0,
  };
}

function fold(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}
