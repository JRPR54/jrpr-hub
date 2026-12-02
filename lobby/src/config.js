import { createClient } from '@supabase/supabase-js';

export const EMOJIS = ['🦈', '⚡', '🦅', '🐂', '🐻', '🎯', '🔥', '💎', '🚀', '👑'];

export const COLORS = {
  navy: '#0B1A33',
  gold: '#D4AF37',
  red: '#C8102E',
};

let client;

export function supabaseEnv() {
  const url = String(import.meta.env.VITE_SUPABASE_URL || '').trim();
  const key = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
  if (!url || !key) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  } catch {
    return null;
  }
  return { url, key };
}

export function getSupabase() {
  const env = supabaseEnv();
  if (!env) return null;
  if (!client) {
    client = createClient(env.url, env.key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return client;
}

export function isPhone() {
  return window.matchMedia('(max-width: 700px)').matches;
}

export function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
