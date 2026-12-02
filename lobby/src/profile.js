import { EMOJIS } from './config.js';
import { sanitizeLoadout } from './hub/catalog.js';

const PROFILE_KEY = 'jrpr.lobby.profile.v1';
const DEMO_ID_KEY = 'jrpr.lobby.demo-id';

export function cleanNickname(value) {
  const cleaned = String(value ?? '')
    .replace(/[\u0000-\u001F]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return Array.from(cleaned).slice(0, 20).join('');
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    const nickname = cleanNickname(data?.nickname);
    if (!nickname) return null;
    return {
      id: typeof data.id === 'string' ? data.id : '',
      nickname,
      emoji: EMOJIS.includes(data?.emoji) ? data.emoji : '🎯',
      loadout: sanitizeLoadout(data?.loadout),
      mode: data.mode === 'supabase' ? 'supabase' : 'demo',
      email: typeof data.email === 'string' ? data.email : '',
    };
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function demoId() {
  let id = localStorage.getItem(DEMO_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(DEMO_ID_KEY, id);
  }
  return id;
}
