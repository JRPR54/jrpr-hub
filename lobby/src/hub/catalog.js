import { countsInMark, passedVolume } from './rules.js';

export const DEFAULT_LOADOUT = {
  v: 1,
  body: 'navy',
  pattern: 'none',
  top: 'tee',
  bottom: 'jeans',
  hat: 'none',
  badge: 'none',
};

const free = { type: 'free' };

export const ITEMS = [
  { id: 'navy', slot: 'body', name: 'Navy', color: '#24509a', unlock: free },
  { id: 'gold', slot: 'body', name: 'Dorado', color: '#e0b84a', unlock: free },
  { id: 'red', slot: 'body', name: 'Rojo', color: '#d01232', unlock: free },
  { id: 'steel', slot: 'body', name: 'Acero', color: '#9aa6b8', unlock: free },
  { id: 'white', slot: 'body', name: 'Blanco', color: '#f7f4ec', unlock: { type: 'xp', xp: 30 } },
  { id: 'ink', slot: 'body', name: 'Tinta', color: '#1b2230', unlock: { type: 'streak', days: 7 } },

  { id: 'none', slot: 'hat', name: 'Sin sombrero', unlock: free },
  { id: 'cap', slot: 'hat', name: 'Gorra JRPR', unlock: free },
  { id: 'visor', slot: 'hat', name: 'Visera', unlock: { type: 'xp', xp: 30 } },
  { id: 'phones', slot: 'hat', name: 'Audífonos', unlock: { type: 'streak', days: 3 } },
  { id: 'pr', slot: 'hat', name: 'Gorra bandera', unlock: { type: 'grade', volume: 1 } },

  { id: 'tee', slot: 'top', name: 'Camiseta', unlock: free },
  { id: 'hoodie', slot: 'top', name: 'Hoodie JRPR', unlock: { type: 'xp', xp: 20 } },
  { id: 'bomber', slot: 'top', name: 'Bomber', unlock: { type: 'streak', days: 7 } },
  { id: 'formal', slot: 'top', name: 'Camisa formal', unlock: { type: 'grade', volume: 2 } },

  { id: 'jeans', slot: 'bottom', name: 'Jeans', unlock: free },
  { id: 'joggers', slot: 'bottom', name: 'Joggers', unlock: { type: 'xp', xp: 20 } },

  { id: 'none', slot: 'pattern', name: 'Liso', unlock: free },
  { id: 'rayas', slot: 'pattern', name: 'Rayas', unlock: { type: 'xp', xp: 15 } },
  { id: 'vela', slot: 'pattern', name: 'Vela', unlock: { type: 'streak', days: 3 } },
  { id: 'cuadros', slot: 'pattern', name: 'Cuadros', unlock: { type: 'xp', xp: 40 } },
  { id: 'camo', slot: 'pattern', name: 'Camuflaje navy', unlock: { type: 'grade', volume: 3 } },

  { id: 'none', slot: 'badge', name: 'Sin insignia', unlock: free },
  { id: 'racha-7', slot: 'badge', name: 'Racha 7', unlock: { type: 'badge', id: 'racha-7' } },
  { id: 'racha-30', slot: 'badge', name: 'Racha 30', unlock: { type: 'badge', id: 'racha-30' } },
  { id: 'racha-100', slot: 'badge', name: 'Racha 100', unlock: { type: 'badge', id: 'racha-100' } },
  { id: 'diario', slot: 'badge', name: 'Diario honesto', unlock: { type: 'badge', id: 'diario' } },
  { id: 'fiel', slot: 'badge', name: 'Fiel al plan', unlock: { type: 'badge', id: 'fiel' } },
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `estudiante-${i + 1}`,
    slot: 'badge',
    name: `Estudiante Vol. ${i + 1}`,
    unlock: { type: 'badge', id: `estudiante-${i + 1}` },
  })),
];

export const EMOTES = [
  { id: 'wave', name: 'Saludar', bubble: '👋', unlock: free },
  { id: 'highfive', name: 'Chocar los cinco', bubble: '✋', unlock: { type: 'xp', xp: 25 } },
  { id: 'gg', name: 'GG', bubble: 'GG', unlock: { type: 'streak', days: 3 } },
  { id: 'think', name: 'Pensar', bubble: '…', unlock: { type: 'grade', volume: 1 } },
  { id: 'confetti', name: 'Confeti', bubble: '🎉', unlock: { type: 'streak', days: 7 } },
];

export const PETS = [
  { id: 'toro', name: 'Toro', soon: true },
  { id: 'oso', name: 'Oso', soon: true },
  { id: 'tiburon', name: 'Tiburón', soon: true },
];

export const STATIONS = [
  { id: 'desk-navy', name: 'Escritorio navy', soon: true },
  { id: 'desk-gold', name: 'Escritorio dorado', soon: true },
  { id: 'desk-triple', name: 'Tres pantallas', soon: true },
];

export const SLOTS = [
  { id: 'body', label: 'Color' },
  { id: 'hat', label: 'Sombrero' },
  { id: 'top', label: 'Arriba' },
  { id: 'bottom', label: 'Abajo' },
  { id: 'pattern', label: 'Patrón' },
  { id: 'badge', label: 'Insignia' },
];

export function itemsIn(slot) {
  return ITEMS.filter((item) => item.slot === slot);
}

export function findItem(slot, id) {
  return ITEMS.find((item) => item.slot === slot && item.id === id) || null;
}

export function earnedBadges(state) {
  const badges = [];
  if (state.streak >= 7) badges.push('racha-7');
  if (state.streak >= 30) badges.push('racha-30');
  if (state.streak >= 100) badges.push('racha-100');
  const imported = state.trades.filter(countsInMark);
  if (imported.length >= 5) badges.push('diario');
  if (imported.filter((trade) => trade.followed_plan).length >= 3) badges.push('fiel');
  for (let volume = 1; volume <= 10; volume += 1) {
    if (passedVolume(state, volume)) badges.push(`estudiante-${volume}`);
  }
  return badges;
}

export function itemUnlocked(item, state) {
  if (!item || item.soon) return false;
  const rule = item.unlock || free;
  if (rule.type === 'free') return true;
  if (rule.type === 'xp') return state.xp >= rule.xp;
  if (rule.type === 'streak') return state.streak >= rule.days;
  if (rule.type === 'grade') return passedVolume(state, rule.volume);
  if (rule.type === 'badge') return earnedBadges(state).includes(rule.id);
  return false;
}

export function unlockLabel(item) {
  if (!item || item.soon) return 'Próximamente';
  const rule = item.unlock || free;
  if (rule.type === 'free') return 'Disponible';
  if (rule.type === 'xp') return `${rule.xp} XP`;
  if (rule.type === 'streak') return `Racha de ${rule.days} días`;
  if (rule.type === 'grade') return `Aprobar el volumen ${rule.volume}`;
  return 'Se gana con el hábito, no con el resultado';
}

export function emoteUnlocked(emote, state) {
  return itemUnlocked(emote, state);
}

export function sanitizeLoadout(raw) {
  const next = { ...DEFAULT_LOADOUT };
  if (!raw || typeof raw !== 'object') return next;
  for (const slot of SLOTS) {
    if (findItem(slot.id, raw[slot.id])) next[slot.id] = raw[slot.id];
  }
  return next;
}

export function loadoutUnlocked(loadout, state) {
  return SLOTS.every((slot) => itemUnlocked(findItem(slot.id, loadout[slot.id]), state));
}
