import './style.css';
import { getSupabase, supabaseEnv } from './config.js';
import { cleanNickname, demoId, loadProfile, saveProfile } from './profile.js';
import { mountHud } from './ui/hud.js';
import { createRealtime } from './net/realtime.js';
import { createGame } from './game/createGame.js';
import { DEFAULT_LOADOUT } from './hub/catalog.js';
import { paintPreview } from './hub/drawAvatar.js';
import { openHub } from './hub/store.js';
import { mountPanels } from './hub/ui.js';

const login = document.getElementById('login');
const emailForm = document.getElementById('form-email');
const demoForm = document.getElementById('form-demo');
const emailInput = document.getElementById('email');
const nickInput = document.getElementById('nickname');
const errorEl = document.getElementById('login-error');
const okEl = document.getElementById('login-ok');
const modeNote = document.getElementById('login-mode');
const demoTitle = document.getElementById('demo-title');
const demoHelp = document.getElementById('demo-help');
const divider = document.getElementById('login-divider');

const configured = Boolean(supabaseEnv());
const supabase = getSupabase();
const hud = mountHud();
const panels = mountPanels();
let game = null;
let realtime = null;
let hub = null;
let pendingUser = null;

function showError(message) {
  errorEl.hidden = !message;
  errorEl.textContent = message || '';
}

function showOk(message) {
  okEl.hidden = !message;
  okEl.textContent = message || '';
}

function paintLogin() {
  const canvas = document.getElementById('login-avatar');
  if (!canvas) return;
  paintPreview(canvas, loadProfile()?.loadout || DEFAULT_LOADOUT, 'down', 1);
}

function prefill(profile) {
  if (!profile) return;
  nickInput.value = profile.nickname;
  paintLogin();
}

async function enterLobby(profile) {
  showError('');
  showOk('');
  profile.loadout = profile.loadout || DEFAULT_LOADOUT;
  hub = await openHub(profile);
  profile.loadout = hub.snapshot().loadout;
  saveProfile(profile);
  panels.attach(hub);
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
  game = createGame(document.getElementById('game'), { profile, realtime, hud, hub });
}

function leaveLobby() {
  if (game) {
    game.destroy(true);
    game = null;
  }
  realtime?.close();
  realtime = null;
  panels.close();
  hub = null;
  hud.hide();
  paintLogin();
  login.hidden = false;
  pendingUser = null;
  demoTitle.textContent = 'Modo demo';
  demoHelp.textContent = 'Sin cuenta. Elige un apodo de hasta 20 caracteres. El personaje se guarda en este navegador y lo cambias adentro.';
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
  const saved = loadProfile();
  const base = {
    nickname,
    emoji: saved?.emoji || '🎯',
    loadout: saved?.loadout || DEFAULT_LOADOUT,
    email: '',
  };
  if (pendingUser) {
    return { ...base, id: pendingUser.id, mode: 'supabase', email: pendingUser.email || '' };
  }
  return { ...base, id: saved?.id || demoId(), mode: 'demo' };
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
  demoHelp.textContent = 'Así te van a ver en la sala. El apodo admite hasta 20 caracteres. La ropa se cambia en Personaje.';
  const saved = loadProfile();
  const fromEmail = cleanNickname(String(user.email || '').split('@')[0] || '');
  if (saved?.id === user.id) prefill(saved);
  else if (!nickInput.value) nickInput.value = fromEmail;
  showOk('');
  showError('');
}

paintLogin();
prefill(loadProfile());
document.addEventListener('jrpr-loadout', () => {
  if (!hub) return;
  const saved = loadProfile();
  if (!saved) return;
  saved.loadout = hub.snapshot().loadout;
  saveProfile(saved);
  paintLogin();
});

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
