import './style.css';
import { EMOJIS, getSupabase, supabaseEnv } from './config.js';
import { cleanNickname, demoId, loadProfile, saveProfile } from './profile.js';
import { mountHud } from './ui/hud.js';
import { createRealtime } from './net/realtime.js';
import { createGame } from './game/createGame.js';

const login = document.getElementById('login');
const emailForm = document.getElementById('form-email');
const demoForm = document.getElementById('form-demo');
const emailInput = document.getElementById('email');
const nickInput = document.getElementById('nickname');
const emojiGrid = document.getElementById('emoji-grid');
const errorEl = document.getElementById('login-error');
const okEl = document.getElementById('login-ok');
const modeNote = document.getElementById('login-mode');
const demoTitle = document.getElementById('demo-title');
const demoHelp = document.getElementById('demo-help');
const divider = document.getElementById('login-divider');

const configured = Boolean(supabaseEnv());
const supabase = getSupabase();
const hud = mountHud();
let game = null;
let realtime = null;
let chosen = '🦈';
let pendingUser = null;

function showError(message) {
  errorEl.hidden = !message;
  errorEl.textContent = message || '';
}

function showOk(message) {
  okEl.hidden = !message;
  okEl.textContent = message || '';
}

function selectEmoji(emoji) {
  chosen = emoji;
  for (const button of emojiGrid.querySelectorAll('button')) {
    const on = button.dataset.emoji === emoji;
    button.setAttribute('aria-checked', on ? 'true' : 'false');
  }
}

function buildEmojiPicker() {
  emojiGrid.replaceChildren();
  for (const emoji of EMOJIS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'emoji-btn';
    button.dataset.emoji = emoji;
    button.textContent = emoji;
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-label', `Avatar ${emoji}`);
    button.setAttribute('aria-checked', emoji === chosen ? 'true' : 'false');
    button.addEventListener('click', () => selectEmoji(emoji));
    emojiGrid.append(button);
  }
}

function prefill(profile) {
  if (!profile) return;
  nickInput.value = profile.nickname;
  if (EMOJIS.includes(profile.emoji)) selectEmoji(profile.emoji);
}

async function enterLobby(profile) {
  showError('');
  showOk('');
  saveProfile(profile);
  try {
    await document.fonts.load('600 16px Inter');
    await document.fonts.load('20px "Noto Color Emoji"');
  } catch {
    /* El sistema usa la fuente que tenga a mano. */
  }
  await document.fonts.ready;
  login.hidden = true;
  hud.show();
  realtime = createRealtime(profile);
  game = createGame(document.getElementById('game'), { profile, realtime, hud });
}

function leaveLobby() {
  if (game) {
    game.destroy(true);
    game = null;
  }
  realtime?.close();
  realtime = null;
  hud.hide();
  login.hidden = false;
  pendingUser = null;
  demoTitle.textContent = 'Modo demo';
  demoHelp.textContent = 'Sin cuenta. Elige un apodo de hasta 20 caracteres y un avatar. Se guarda en este navegador.';
  if (configured) {
    emailForm.hidden = false;
    divider.hidden = false;
  }
}

function profileFromDemo() {
  const nickname = cleanNickname(nickInput.value);
  if (!nickname) {
    showError('Escribe un apodo de hasta 20 caracteres.');
    nickInput.focus();
    return null;
  }
  if (!EMOJIS.includes(chosen)) {
    showError('Elige un avatar.');
    return null;
  }
  if (pendingUser) {
    return {
      id: pendingUser.id,
      nickname,
      emoji: chosen,
      mode: 'supabase',
      email: pendingUser.email || '',
    };
  }
  return {
    id: demoId(),
    nickname,
    emoji: chosen,
    mode: 'demo',
    email: '',
  };
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function authMessage(error) {
  const text = String(error?.message || '').toLowerCase();
  if (text.includes('rate')) return 'Espera un momento antes de pedir otro enlace.';
  if (text.includes('email')) return 'Ese correo no se ve bien.';
  return 'No se pudo enviar el enlace. Revisa la configuración e inténtalo otra vez.';
}

function showProfileStep(user) {
  pendingUser = user;
  emailForm.hidden = true;
  divider.hidden = true;
  demoTitle.textContent = 'Tu ficha en el lobby';
  demoHelp.textContent = 'Así te van a ver en la sala. El apodo admite hasta 20 caracteres.';
  const saved = loadProfile();
  const fromEmail = cleanNickname(String(user.email || '').split('@')[0] || '');
  if (saved?.id === user.id) prefill(saved);
  else if (!nickInput.value) nickInput.value = fromEmail;
  showOk('');
  showError('');
}

buildEmojiPicker();
prefill(loadProfile());

if (!configured) {
  emailForm.hidden = true;
  divider.hidden = true;
  modeNote.hidden = false;
  modeNote.textContent = 'Supabase no está configurado. El lobby corre en modo demo, con personas de ejemplo.';
} else {
  modeNote.hidden = true;
}

demoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const profile = profileFromDemo();
  if (profile) enterLobby(profile);
});

emailForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  showOk('');
  const email = emailInput.value.trim();
  if (!validEmail(email)) {
    showError('Ese correo no se ve bien.');
    emailInput.focus();
    return;
  }
  const button = emailForm.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
        shouldCreateUser: true,
      },
    });
    if (error) {
      showError(authMessage(error));
      return;
    }
    showError('');
    showOk('Listo. Revisa tu correo y abre el enlace en este mismo dispositivo.');
  } catch {
    showError('No se pudo enviar el enlace. Revisa la conexión e inténtalo otra vez.');
  } finally {
    button.disabled = false;
  }
});

hud.onExit(async () => {
  if (supabase) {
    try {
      await supabase.auth.signOut();
    } catch {
      /* Salir igual: el lobby vuelve a la pantalla de entrada. */
    }
  }
  leaveLobby();
});

if (supabase) {
  supabase.auth.getSession().then(({ data }) => {
    if (data.session?.user) showProfileStep(data.session.user);
  });
  supabase.auth.onAuthStateChange((event, session) => {
    if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session?.user && !game) {
      showProfileStep(session.user);
    }
  });
}
