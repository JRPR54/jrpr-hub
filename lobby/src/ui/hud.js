import { isPhone } from '../config.js';

const STATUS = {
  en_linea: 'En línea',
  en_trade: 'En trade',
};

export function mountHud() {
  const root = document.getElementById('hud');
  const room = document.getElementById('hud-room');
  const mode = document.getElementById('hud-mode');
  const online = document.getElementById('hud-online');
  const roster = document.getElementById('hud-roster');
  const hint = document.getElementById('hud-hint');
  const banner = document.getElementById('hud-banner');
  const exit = document.getElementById('hud-exit');
  const play = document.getElementById('game');

  let onExit = () => {};
  let hintText = '';
  let flashText = '';
  let flashUntil = 0;
  let rendered = '';
  let open = false;

  function movementHint() {
    return isPhone()
      ? 'Toca el piso para caminar'
      : 'Clic para caminar · WASD o flechas';
  }

  function renderHint() {
    const text = performance.now() < flashUntil ? flashText : hintText;
    if (text === rendered) return;
    rendered = text;
    hint.textContent = text;
  }

  online.addEventListener('click', () => {
    open = !open;
    roster.hidden = !open;
    online.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  exit.addEventListener('click', () => onExit());

  return {
    show() {
      root.hidden = false;
      hintText = movementHint();
      renderHint();
    },
    hide() {
      root.hidden = true;
      open = false;
      roster.hidden = true;
      online.setAttribute('aria-expanded', 'false');
    },
    setRoom(roomId) {
      const trading = roomId === 'trading';
      room.textContent = trading ? 'Trading Room' : 'Lobby';
      banner.hidden = !trading;
      banner.textContent = 'Datos con 10 min de retraso. Las pantallas del mapa son ejemplo, no señales.';
      play?.setAttribute('aria-label', trading ? 'Trading Room' : 'Lobby de JRPR');
      if (!flashText) hintText = movementHint();
      renderHint();
    },
    setMode(demo) {
      mode.textContent = demo ? 'Modo demo' : 'En vivo';
      mode.classList.toggle('is-live', !demo);
    },
    setPeople(list, selfId) {
      const people = Array.isArray(list) ? list : [];
      online.textContent = `${people.length} en línea`;
      roster.replaceChildren();
      const ordered = [...people].sort((a, b) => {
        if (a.id === selfId) return -1;
        if (b.id === selfId) return 1;
        return a.name.localeCompare(b.name, 'es');
      });
      if (!ordered.length) {
        const empty = document.createElement('p');
        empty.className = 'roster-empty';
        empty.textContent = 'Nadie más en esta sala.';
        roster.append(empty);
        return;
      }
      for (const person of ordered) {
        const row = document.createElement('div');
        row.className = 'roster-row';
        const face = document.createElement('span');
        face.className = 'roster-emoji';
        face.textContent = person.emoji || '🎯';
        const name = document.createElement('span');
        name.className = 'roster-name';
        name.textContent = person.id === selfId ? `${person.name} · Tú` : person.name;
        const status = document.createElement('span');
        status.className = 'roster-status';
        status.textContent = STATUS[person.status] || 'En línea';
        if (person.status === 'en_trade') status.classList.add('is-trade');
        row.append(face, name, status);
        roster.append(row);
      }
    },
    setHint(text) {
      hintText = text;
      renderHint();
    },
    flash(text) {
      flashText = text;
      flashUntil = performance.now() + 2800;
      rendered = '';
      renderHint();
    },
    defaultHint() {
      return movementHint();
    },
    onExit(fn) {
      onExit = fn;
    },
  };
}
