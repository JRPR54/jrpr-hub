import { getSupabase } from '../config.js';
import { sanitizeLoadout, DEFAULT_LOADOUT } from './catalog.js';
import { cleanManual, cleanPlan } from './forms.js';
import {
  addTrades,
  blankState,
  claimMission,
  levelFor,
  markLesson,
  recordQuiz,
  savePlan,
} from './rules.js';

const KEY = 'jrpr.hub.v1';

export async function openHub(profile) {
  if (profile.mode === 'supabase') {
    const client = getSupabase();
    if (client) {
      try {
        return await RemoteHub.open(client, profile);
      } catch (error) {
        const local = LocalHub.open(profile);
        local.warning = 'Supabase no respondió. Esta sesión queda en este navegador.';
        local.warningDetail = error?.message || '';
        return local;
      }
    }
  }
  return LocalHub.open(profile);
}

class LocalHub {
  constructor(profile, state) {
    this.profile = profile;
    this.state = state;
    this.mode = 'demo';
    this.warning = '';
    this.listeners = new Set();
    this.key = `${KEY}.${profile.id}`;
  }

  static open(profile) {
    const saved = readJson(localStorage.getItem(`${KEY}.${profile.id}`));
    const state = saved?.v === 1 ? hydrate(saved) : blankState();
    state.loadout = sanitizeLoadout(state.loadout || profile.loadout || DEFAULT_LOADOUT);
    return new LocalHub(profile, state);
  }

  snapshot() {
    return this.state;
  }

  on(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    localStorage.setItem(this.key, JSON.stringify(this.state));
    for (const fn of this.listeners) fn(this.state);
  }

  setLoadout(loadout) {
    this.state.loadout = sanitizeLoadout(loadout);
    this.emit();
    return { error: '' };
  }

  submitPlan(input) {
    const cleaned = cleanPlan(input);
    if (cleaned.error) return { error: cleaned.error, awarded: 0 };
    const result = savePlan(this.state, cleaned.value, new Date().toISOString());
    this.emit();
    return { error: '', ...result };
  }

  importRows(rows) {
    const safe = rows.filter((row) => row.tier === 'importado');
    if (safe.length !== rows.length) return { error: 'En esta fase no entra la verificación por broker.', accepted: [] };
    const result = addTrades(this.state, safe, new Date().toISOString());
    this.emit();
    return { error: '', ...result };
  }

  addManual(input) {
    const cleaned = cleanManual(input);
    if (cleaned.error) return { error: cleaned.error, accepted: [] };
    const result = addTrades(this.state, [{
      ...cleaned.value,
      fill_id: cleaned.value.fill_id || `manual-${crypto.randomUUID()}`,
      tier: 'manual',
      source: 'manual',
    }], new Date().toISOString());
    this.emit();
    return { error: '', ...result };
  }

  submitQuiz(payload) {
    const result = recordQuiz(this.state, payload, new Date().toISOString());
    this.emit();
    return result;
  }

  readLesson(volume, lesson) {
    markLesson(this.state, volume, lesson, new Date().toISOString());
    this.emit();
  }

  claimMission() {
    const result = claimMission(this.state, new Date().toISOString());
    this.emit();
    return result;
  }
}

class RemoteHub {
  constructor(client, profile, state) {
    this.client = client;
    this.profile = profile;
    this.state = state;
    this.mode = 'supabase';
    this.warning = '';
    this.listeners = new Set();
  }

  static async open(client, profile) {
    const id = profile.id;
    const { data: existing, error } = await client.from('profiles').select('*').eq('id', id).maybeSingle();
    if (error) throw error;
    if (!existing) {
      const inserted = await client.from('profiles').insert({
        id,
        nickname: profile.nickname,
        emoji: profile.emoji || '🎯',
      }).select().single();
      if (inserted.error) throw inserted.error;
    }
    const [avatar, plans, trades, xpEvents, quizzes] = await Promise.all([
      client.from('avatars').select('loadout').eq('user_id', id).maybeSingle(),
      client.from('plans').select('*').eq('user_id', id).order('created_at'),
      client.from('trades').select('*').eq('user_id', id).order('created_at'),
      client.from('xp_events').select('*').eq('user_id', id).order('created_at'),
      client.from('quiz_results').select('*').eq('user_id', id).order('created_at'),
    ]);
    for (const result of [avatar, plans, trades, xpEvents, quizzes]) {
      if (result.error) throw result.error;
    }
    const profileRow = existing || (await client.from('profiles').select('*').eq('id', id).single()).data;
    const state = blankState();
    state.xp = profileRow.xp || 0;
    state.level = profileRow.level || levelFor(state.xp);
    state.streak = profileRow.streak || 0;
    state.streakFreezes = profileRow.streak_freezes || 0;
    state.lastActiveOn = profileRow.last_active_on;
    state.freezesGranted = profileRow.freeze_granted || [];
    state.missionClaimedOn = profileRow.mission_claimed_on;
    state.lessons = profileRow.lessons || [];
    state.loadout = sanitizeLoadout(avatar.data?.loadout || DEFAULT_LOADOUT);
    state.plans = (plans.data || []).map(fromPlan);
    state.trades = (trades.data || []).map(fromTrade);
    state.xpEvents = (xpEvents.data || []).map(fromXp);
    state.quizzes = (quizzes.data || []).map(fromQuiz);
    return new RemoteHub(client, profile, state);
  }

  snapshot() {
    return this.state;
  }

  on(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) fn(this.state);
  }

  async persistProfile() {
    const { error } = await this.client.from('profiles').update({
      nickname: this.profile.nickname,
      xp: this.state.xp,
      level: this.state.level,
      streak: this.state.streak,
      streak_freezes: this.state.streakFreezes,
      last_active_on: this.state.lastActiveOn,
      freeze_granted: this.state.freezesGranted,
      mission_claimed_on: this.state.missionClaimedOn,
      lessons: this.state.lessons,
    }).eq('id', this.profile.id);
    if (error) throw error;
  }

  async setLoadout(loadout) {
    this.state.loadout = sanitizeLoadout(loadout);
    const { error } = await this.client.from('avatars').upsert({
      user_id: this.profile.id,
      loadout: this.state.loadout,
      updated_at: new Date().toISOString(),
    });
    if (error) return { error: 'No se pudo guardar el personaje.' };
    this.emit();
    return { error: '' };
  }

  async submitPlan(input) {
    const cleaned = cleanPlan(input);
    if (cleaned.error) return { error: cleaned.error, awarded: 0 };
    const before = this.state.plans.length;
    const result = savePlan(this.state, cleaned.value, new Date().toISOString());
    try {
      if (result.edited) {
        const { error } = await this.client.from('plans').update({
          instrument: result.plan.instrument,
          bias: result.plan.bias,
          entry_idea: result.plan.entry_idea,
          stop_idea: result.plan.stop_idea,
          target_idea: result.plan.target_idea,
          risk_r: result.plan.risk_r,
          reason: result.plan.reason,
        }).eq('id', result.plan.id);
        if (error) throw error;
      } else {
        const { data, error } = await this.client.from('plans').insert({
          user_id: this.profile.id,
          instrument: result.plan.instrument,
          bias: result.plan.bias,
          entry_idea: result.plan.entry_idea,
          stop_idea: result.plan.stop_idea,
          target_idea: result.plan.target_idea,
          risk_r: result.plan.risk_r,
          reason: result.plan.reason,
        }).select().single();
        if (error) throw error;
        result.plan.id = data.id;
        result.plan.created_at = data.created_at;
        result.plan.locked_at = data.locked_at;
        await this.persistXpSince(before);
        await this.persistProfile();
      }
    } catch (error) {
      return { error: error.message || 'No se pudo guardar el plan.', awarded: 0 };
    }
    this.emit();
    return { error: '', ...result };
  }

  async importRows(rows) {
    const safe = rows.filter((row) => row.tier === 'importado');
    if (safe.length !== rows.length) return { error: 'En esta fase no entra la verificación por broker.', accepted: [] };
    return this.pushTrades(safe);
  }

  async addManual(input) {
    const cleaned = cleanManual(input);
    if (cleaned.error) return { error: cleaned.error, accepted: [] };
    return this.pushTrades([{
      ...cleaned.value,
      fill_id: cleaned.value.fill_id || `manual-${crypto.randomUUID()}`,
      tier: 'manual',
      source: 'manual',
    }]);
  }

  async pushTrades(rows) {
    const draft = structuredClone(this.state);
    const stamp = draft.xpEvents.length;
    const result = addTrades(draft, rows, new Date().toISOString());
    if (result.error) return { ...result, accepted: [] };
    if (!result.accepted.length) return { error: '', ...result };
    const payload = result.accepted.map((trade) => toTrade(trade, this.profile.id));
    const { error } = await this.client.from('trades').insert(payload);
    if (error) return { error: 'No se pudo guardar. Si el fill ya estaba, no se duplica.', accepted: [] };
    this.state = draft;
    try {
      await this.persistXpSince(stamp);
      await this.persistProfile();
      await this.lockRemotePlans();
    } catch (caught) {
      return { error: caught.message || 'Las operaciones se guardaron, pero el XP no.', ...result };
    }
    this.emit();
    return { error: '', ...result };
  }

  async submitQuiz(payload) {
    const draft = structuredClone(this.state);
    const stamp = draft.xpEvents.length;
    const result = recordQuiz(draft, payload, new Date().toISOString());
    const { error } = await this.client.from('quiz_results').insert({
      user_id: this.profile.id,
      volume: payload.volume,
      score: payload.score,
      passed: payload.passed,
      answers: payload.answers,
    });
    if (error) return { awarded: 0, firstPass: false, error: 'No se pudo guardar el quiz.' };
    this.state = draft;
    await this.persistXpSince(stamp);
    await this.persistProfile();
    this.emit();
    return result;
  }

  async readLesson(volume, lesson) {
    markLesson(this.state, volume, lesson, new Date().toISOString());
    await this.persistProfile();
    this.emit();
  }

  async claimMission() {
    const stamp = this.state.xpEvents.length;
    const result = claimMission(this.state, new Date().toISOString());
    if (!result.error) {
      await this.persistXpSince(stamp);
      await this.persistProfile();
    }
    this.emit();
    return result;
  }

  async persistXpSince(index) {
    const fresh = this.state.xpEvents.slice(index);
    if (!fresh.length) return;
    const { error } = await this.client.from('xp_events').insert(fresh.map((event) => ({
      user_id: this.profile.id,
      kind: event.kind,
      xp: event.xp,
      awarded: event.awarded,
      day: event.day,
      ref: event.ref,
    })));
    if (error) throw error;
  }

  async lockRemotePlans() {
    for (const plan of this.state.plans) {
      if (!plan.locked_at) continue;
      await this.client.from('plans').update({ locked_at: plan.locked_at }).eq('id', plan.id).is('locked_at', null);
    }
  }
}

function hydrate(saved) {
  const state = blankState();
  Object.assign(state, saved);
  state.plans ||= [];
  state.trades ||= [];
  state.xpEvents ||= [];
  state.quizzes ||= [];
  state.lessons ||= [];
  state.freezesGranted ||= [];
  state.level = levelFor(state.xp || 0);
  return state;
}

function readJson(raw) {
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function fromPlan(row) {
  return {
    id: row.id,
    instrument: row.instrument,
    bias: row.bias,
    entry_idea: row.entry_idea,
    stop_idea: row.stop_idea,
    target_idea: row.target_idea,
    risk_r: Number(row.risk_r),
    reason: row.reason,
    created_at: row.created_at,
    locked_at: row.locked_at,
  };
}

function fromTrade(row) {
  return {
    id: row.id,
    fill_id: row.fill_id,
    symbol: row.symbol,
    side: row.side,
    qty: Number(row.qty),
    entry_at: row.entry_at,
    exit_at: row.exit_at,
    entry_price: Number(row.entry_price),
    exit_price: row.exit_price == null ? null : Number(row.exit_price),
    pnl: row.pnl == null ? null : Number(row.pnl),
    fees: row.fees == null ? null : Number(row.fees),
    result_r: row.result_r == null ? null : Number(row.result_r),
    tier: row.tier,
    source: row.source,
    sim: row.sim,
    plan_id: row.plan_id,
    followed_plan: row.followed_plan,
    created_at: row.created_at,
  };
}

function fromXp(row) {
  return {
    id: row.id,
    kind: row.kind,
    xp: row.xp,
    awarded: row.awarded,
    day: row.day,
    ref: row.ref || '',
    at: row.created_at,
  };
}

function fromQuiz(row) {
  return {
    id: row.id,
    volume: row.volume,
    score: row.score,
    passed: row.passed,
    answers: row.answers || {},
    at: row.created_at,
  };
}

function toTrade(trade, userId) {
  return {
    user_id: userId,
    fill_id: trade.fill_id,
    entry_at: trade.entry_at,
    exit_at: trade.exit_at,
    symbol: trade.symbol,
    side: trade.side,
    qty: trade.qty,
    entry_price: trade.entry_price,
    exit_price: trade.exit_price,
    pnl: trade.pnl,
    fees: trade.fees,
    result_r: trade.result_r,
    tier: trade.tier,
    source: trade.source,
    sim: trade.sim,
    plan_id: trade.plan_id,
    followed_plan: trade.followed_plan,
  };
}
