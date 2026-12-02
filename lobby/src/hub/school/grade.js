import { parseClave } from './parse.js';

const KEYS = {
  1: () => import('./claves/vol01.js'),
  2: () => import('./claves/vol02.js'),
  3: () => import('./claves/vol03.js'),
  4: () => import('./claves/vol04.js'),
  5: () => import('./claves/vol05.js'),
  6: () => import('./claves/vol06.js'),
  7: () => import('./claves/vol07.js'),
  8: () => import('./claves/vol08.js'),
  9: () => import('./claves/vol09.js'),
  10: () => import('./claves/vol10.js'),
};

const STOP = new Set(`a al algo algun alguna algunos algunas ante aquel aquella como con contra cual cuando de del desde donde el ella ellas ellos en entre era es esa ese eso esta este esto fue ha han hasta hay la las le les lo los mas me mi mis muy no nos o para pero poco por porque que se sin sobre su sus te ti tu un una uno y ya`.split(' '));

export async function loadClave(volume) {
  const loader = KEYS[volume];
  if (!loader) throw new Error('Ese volumen no tiene clave.');
  const mod = await loader();
  return parseClave(mod.markdown);
}

export function gradeAnswers(questions, answers, key) {
  const byN = new Map(key.map((item) => [item.n, item]));
  const details = questions.map((question) => {
    const official = byN.get(question.n);
    const given = answers[question.n] ?? '';
    let ok = false;
    if (question.kind === 'mc') {
      ok = Boolean(official?.letter) && String(given).toUpperCase() === official.letter;
    } else {
      ok = shortOk(given, official?.explanation || '');
    }
    return {
      n: question.n,
      kind: question.kind,
      ok,
      letter: official?.letter || null,
      explanation: official?.explanation || '',
    };
  });
  const score = details.filter((item) => item.ok).length;
  return { score, passed: score >= 8, total: questions.length, details };
}

export function shortOk(user, keyText) {
  const given = fold(user);
  if (given.trim().length < 8) return false;
  const words = significant(keyText);
  const numbers = (fold(keyText).match(/\d+(?:[.,]\d+)?/g) || []);
  const uniqueNumbers = [...new Set(numbers)];
  let numberHits = 0;
  for (const num of uniqueNumbers) {
    const alt = num.replace('.', ',');
    if (given.includes(num) || given.includes(alt)) numberHits += 1;
  }
  const givenWords = new Set(significant(user));
  let hits = 0;
  for (const word of words) if (givenWords.has(word)) hits += 1;
  const need = Math.min(3, Math.max(2, Math.ceil(words.size * 0.22)));
  if (uniqueNumbers.length >= 2 && numberHits < 1) return false;
  if (!words.size) return given.trim().length >= 20;
  return hits >= need;
}

function significant(text) {
  const out = new Set();
  for (const word of fold(text).split(/[^a-z0-9áéíóúüñ]+/i)) {
    const clean = fold(word);
    if (clean.length >= 5 && !STOP.has(clean)) out.add(clean);
  }
  return out;
}

function fold(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();
}
