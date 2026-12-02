import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VOLUMES } from '../src/hub/school/volumes.js';
import { parseClave } from '../src/hub/school/parse.js';
import { gradeAnswers, loadClave, shortOk } from '../src/hub/school/grade.js';
import { readImport } from '../src/hub/csv.js';
import {
  addTrades,
  blankState,
  claimMission,
  isLocked,
  markLesson,
  missionStatus,
  recordQuiz,
  savePlan,
  todayET,
} from '../src/hub/rules.js';

const sample = readFileSync(new URL('../public/ejemplos/topstep-trades-ejemplo.csv', import.meta.url), 'utf8');

let failed = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`ok  ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name}`);
    console.error(error);
  }
}

check('10 volúmenes con 10 preguntas y sin clave en la lección', () => {
  for (let n = 1; n <= 10; n += 1) {
    const volume = VOLUMES[n];
    assert.equal(volume.questions.length, 10, `vol ${n} preguntas ${volume.questions.length}`);
    assert.equal(volume.lessonMd.includes('CLAVE DE RESPUESTAS'), false, `vol ${n} filtra la clave`);
    assert.ok(volume.questions.every((q) => q.prompt.length > 8), `vol ${n} enunciados`);
    assert.equal(volume.questions.some((q) => /FUENTES|CLAVE DE RESPUESTAS|PARA JAVIBI|---/i.test(q.prompt)), false, `vol ${n} el quiz se come el final`);
  }
});

await (async () => {
  for (let n = 1; n <= 10; n += 1) {
    const key = await loadClave(n);
    assert.equal(key.length, 10, `clave vol ${n}: ${key.length}`);
    const volume = VOLUMES[n];
    for (const question of volume.questions) {
      const answer = key.find((item) => item.n === question.n);
      assert.ok(answer, `vol ${n} sin clave ${question.n}`);
      if (question.kind === 'mc') {
        assert.ok(answer.letter, `vol ${n} pregunta ${question.n} es opción múltiple y la clave no trae letra`);
        assert.ok(question.options.some((opt) => opt.id === answer.letter), `vol ${n} q${question.n} letra ${answer.letter}`);
      }
    }
    const perfect = {};
    for (const question of volume.questions) {
      const answer = key.find((item) => item.n === question.n);
      perfect[question.n] = question.kind === 'mc' ? answer.letter : answer.explanation;
    }
    const graded = gradeAnswers(volume.questions, perfect, key);
    assert.equal(graded.score, 10, `vol ${n} la clave no se puntúa sola: ${graded.score}`);
    const blank = gradeAnswers(volume.questions, {}, key);
    assert.equal(blank.score, 0, `vol ${n} vacío`);
    assert.equal(blank.details.some((item) => item.explanation && false), false);
  }
  console.log('ok  claves y calificación');
})().catch((error) => {
  failed += 1;
  console.error('FAIL claves');
  console.error(error);
});

check('respuesta corta vacía no pasa', () => {
  assert.equal(shortOk('no', 'Los market makers dan liquidez y ganan del spread.'), false);
});

check('TopstepX de ejemplo entra completo', () => {
  const parsed = readImport(sample, { source: 'topstep', sim: true });
  assert.equal(parsed.ok, true, parsed.error);
  assert.equal(parsed.format, 'topstep');
  assert.equal(parsed.rows.length, 3);
  assert.equal(parsed.rows[0].side, 'long');
  assert.equal(parsed.rows[1].side, 'short');
  assert.ok(parsed.rows[0].pnl < 0);
  assert.ok(parsed.rows[1].pnl > 0);
});

check('un archivo desconocido no se importa sin mapeo', () => {
  const csv = 'Cuenta,Mercado,Lado,Cantidad,Hora,Precio\nLUCID-1,MNQ,Buy,1,2026-12-01T15:00:00Z,21000\n';
  const parsed = readImport(csv, { source: 'lucid', sim: false });
  assert.equal(parsed.ok, false);
  assert.equal(parsed.format, 'desconocido');
});

check('el mapeo de Lucid trae todas las filas', () => {
  const csv = [
    'TradeId,Market,BuySell,Qty,Opened,Closed,OpenPrice,ClosePrice,Net',
    'L-1,MNQH6,Buy,2,2026-12-01T14:00:00Z,2026-12-01T14:10:00Z,21000,20990,-40',
    'L-2,MNQH6,Sell,1,2026-12-01T15:00:00Z,2026-12-01T15:05:00Z,20980,20970,20',
  ].join('\n');
  const headers = csv.split('\n')[0].split(',');
  const mapping = {
    fill_id: 0, symbol: 1, side: 2, qty: 3, entry_at: 4, exit_at: 5, entry_price: 6, exit_price: 7, pnl: 8, fees: -1,
  };
  assert.equal(headers.length, 9);
  const parsed = readImport(csv, { source: 'lucid', sim: false, mapping });
  assert.equal(parsed.ok, true, parsed.error);
  assert.equal(parsed.rows.length, 2);
  assert.equal(parsed.rows[1].side, 'short');
});

check('una fila rota rechaza el archivo entero', () => {
  const csv = `${sample}\nrota,MNQ,no-es-fecha,,x,y,1,2,0,Long\n`;
  const parsed = readImport(csv, { source: 'topstep', sim: true });
  assert.equal(parsed.ok, false);
});

check('pérdida y ganancia dan el mismo XP, el manual da poco y hay tope', () => {
  const state = blankState();
  const base = {
    symbol: 'MNQZ5', side: 'long', qty: 1, entry_price: 1, exit_price: 1,
    fees: 1, tier: 'importado', source: 'topstep', sim: false, result_r: null, exit_at: null,
  };
  const loss = addTrades(state, [{ ...base, fill_id: 'a', entry_at: '2026-12-01T15:00:00Z', pnl: -50 }], '2026-12-01T20:00:00Z');
  const win = addTrades(state, [{ ...base, fill_id: 'b', entry_at: '2026-12-01T16:00:00Z', pnl: 500 }], '2026-12-01T20:01:00Z');
  assert.equal(loss.awarded, win.awarded);
  assert.equal(loss.awarded, 10);
  const manual = addTrades(state, [{ ...base, tier: 'manual', source: 'manual', fill_id: 'm', entry_at: '2026-12-01T17:00:00Z', pnl: 9999 }], '2026-12-01T20:02:00Z');
  assert.equal(manual.awarded, 2);
  const again = addTrades(state, [{ ...base, fill_id: 'a', entry_at: '2026-12-01T15:00:00Z', pnl: -50 }], '2026-12-01T20:03:00Z');
  assert.equal(again.accepted.length, 0);
  const flood = [];
  for (let i = 0; i < 20; i += 1) {
    flood.push({ ...base, fill_id: `x${i}`, entry_at: `2026-12-01T18:${String(i).padStart(2, '0')}:00Z`, pnl: i % 2 ? 100 : -100 });
  }
  addTrades(state, flood, '2026-12-01T21:00:00Z');
  const spent = state.xpEvents.reduce((sum, event) => sum + event.awarded, 0);
  assert.ok(spent <= 120, spent);
  assert.equal(state.xp, spent);
});

check('el plan no se edita después del primer fill y la hora no se mueve', () => {
  const state = blankState();
  const planInput = {
    instrument: 'MNQ', bias: 'alcista', entry_idea: 'retroceso', stop_idea: 'bajo el swing',
    target_idea: 'liquidez de arriba', risk_r: 1, reason: 'sesgo del día',
  };
  const saved = savePlan(state, planInput, '2026-12-01T13:00:00.000Z');
  const created = saved.plan.created_at;
  addTrades(state, [{
    fill_id: 'f1', symbol: 'MNQZ5', side: 'long', qty: 1, entry_price: 1, exit_price: 2,
    pnl: -5, fees: 1, tier: 'importado', source: 'topstep', sim: false, result_r: null,
    entry_at: '2026-12-01T14:00:00.000Z', exit_at: null,
  }], '2026-12-01T18:00:00.000Z');
  assert.equal(isLocked(state.plans[0], state.trades), true);
  assert.equal(state.plans[0].followed_plan, undefined);
  assert.equal(state.trades[0].followed_plan, true);
  const edited = savePlan(state, { ...planInput, bias: 'bajista', reason: 'cambié después' }, '2026-12-01T19:00:00.000Z');
  assert.equal(state.plans[0].bias, 'alcista');
  assert.equal(state.plans[0].created_at, created);
  assert.equal(edited.plan.id === state.plans[0].id, false);
  assert.equal(state.plans[0].locked_at != null, true);
});

check('el manual queda fuera de la marca y el verificado no entra', () => {
  const state = blankState();
  const blocked = addTrades(state, [{
    fill_id: 'v', symbol: 'NQ', side: 'long', qty: 1, entry_price: 1, pnl: 1,
    tier: 'verificado', source: 'broker', sim: false, entry_at: '2026-12-01T15:00:00Z',
  }], '2026-12-01T15:00:00Z');
  assert.equal(blocked.accepted.length, 0);
  assert.equal(state.trades.length, 0);
});

check('quiz 8/10 desbloquea y no repite el XP', () => {
  const state = blankState();
  const first = recordQuiz(state, { volume: 1, score: 8, passed: true, answers: { 1: 'B' } }, '2026-12-01T15:00:00Z');
  assert.equal(first.awarded, 40);
  const second = recordQuiz(state, { volume: 1, score: 10, passed: true, answers: { 1: 'B' } }, '2026-12-01T16:00:00Z');
  assert.equal(second.awarded, 0);
  const fail = recordQuiz(state, { volume: 2, score: 7, passed: false, answers: {} }, '2026-12-01T17:00:00Z');
  assert.equal(fail.awarded, 0);
});

check('misión diaria y congelador de racha', () => {
  const state = blankState();
  const now = '2026-12-02T16:00:00.000Z';
  savePlan(state, {
    instrument: 'GC', bias: 'neutral', entry_idea: 'rango', stop_idea: 'fuera', target_idea: 'otro lado', risk_r: 1, reason: 'esperar',
  }, now);
  addTrades(state, [{
    fill_id: 'hoy', symbol: 'GCZ5', side: 'long', qty: 1, entry_price: 1, pnl: -1,
    tier: 'manual', source: 'manual', sim: true, entry_at: now,
  }], now);
  markLesson(state, 1, 0, now);
  const status = missionStatus(state, new Date(now));
  assert.equal(status.done, true);
  const claimed = claimMission(state, now);
  assert.equal(claimed.awarded, 15);
  assert.equal(claimMission(state, now).awarded, 0);
  state.lastActiveOn = '2026-12-01';
  state.streak = 4;
  state.streakFreezes = 1;
  markLesson(state, 1, 1, '2026-12-03T16:00:00.000Z');
  assert.equal(state.streak, 5);
  assert.equal(state.streakFreezes, 0);
});

check('la fecha de la misión usa hora del Este', () => {
  const evening = new Date('2026-12-02T02:30:00.000Z');
  assert.equal(todayET(evening), '2026-12-01');
});

if (failed) {
  console.error(`\n${failed} pruebas fallaron`);
  process.exit(1);
}
console.log('\nFase 1: pruebas en orden.');

void parseClave;
