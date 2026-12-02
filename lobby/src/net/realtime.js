import { getSupabase } from '../config.js';

const LOBBY_BOTS = [
  { id: 'demo-eva', name: 'Eva Ejemplo', emoji: '🦈', tx: 15, ty: 8, loadout: { v: 1, body: 'red', pattern: 'rayas', top: 'hoodie', bottom: 'joggers', hat: 'cap', badge: 'none' } },
  { id: 'demo-ian', name: 'Ian Ejemplo', emoji: '🐂', tx: 10, ty: 8, loadout: { v: 1, body: 'gold', pattern: 'none', top: 'tee', bottom: 'jeans', hat: 'visor', badge: 'none' } },
  { id: 'demo-luz', name: 'Luz Ejemplo', emoji: '🔥', tx: 15, ty: 14, loadout: { v: 1, body: 'navy', pattern: 'vela', top: 'hoodie', bottom: 'jeans', hat: 'phones', badge: 'none' } },
  { id: 'demo-omar', name: 'Omar Ejemplo', emoji: '👑', tx: 20, ty: 10, loadout: { v: 1, body: 'steel', pattern: 'cuadros', top: 'formal', bottom: 'jeans', hat: 'pr', badge: 'none' } },
];

const TRADING_BOTS = [
  { id: 'demo-noa', name: 'Noa Ejemplo', emoji: '💎', tx: 15, ty: 9, loadout: { v: 1, body: 'white', pattern: 'none', top: 'bomber', bottom: 'joggers', hat: 'cap', badge: 'none' } },
  { id: 'demo-teo', name: 'Teo Ejemplo', emoji: '🚀', tx: 10, ty: 10, loadout: { v: 1, body: 'ink', pattern: 'camo', top: 'tee', bottom: 'joggers', hat: 'none', badge: 'none' } },
];

function bfs(map, sx, sy, tx, ty) {
  if (sx === tx && sy === ty) return [];
  const width = map.width;
  const height = map.height;
  const previous = new Map([[`${sx},${sy}`, null]]);
  const queue = [[sx, sy]];
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      const key = `${nx},${ny}`;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height || previous.has(key)) continue;
      if (map.blocked[ny * width + nx]) continue;
      previous.set(key, `${x},${y}`);
      if (nx === tx && ny === ty) {
        const path = [];
        let cursor = key;
        while (cursor && cursor !== `${sx},${sy}`) {
          const [px, py] = cursor.split(',').map(Number);
          path.push({ x: px, y: py });
          cursor = previous.get(cursor);
        }
        path.reverse();
        return path;
      }
      queue.push([nx, ny]);
    }
  }
  return [];
}

class Bot {
  constructor(spec, map) {
    this.id = spec.id;
    this.name = spec.name;
    this.emoji = spec.emoji;
    this.loadout = spec.loadout;
    this.status = 'en_linea';
    this.tx = spec.tx;
    this.ty = spec.ty;
    this.x = (spec.tx + 0.5) * map.tile;
    this.y = (spec.ty + 0.5) * map.tile;
    this.path = [];
    this.wait = 1.8 + Math.random();
    this.map = map;
  }

  update(dt) {
    const tile = this.map.tile;
    if (!this.path.length) {
      this.wait -= dt;
      if (this.wait > 0 || !this.map.interior.length) return;
      const goal = this.map.interior[Math.floor(Math.random() * this.map.interior.length)];
      this.path = bfs(this.map, this.tx, this.ty, goal.x, goal.y);
      this.wait = 0.8 + Math.random() * 1.6;
      return;
    }
    const next = this.path[0];
    const targetX = (next.x + 0.5) * tile;
    const targetY = (next.y + 0.5) * tile;
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const distance = Math.hypot(dx, dy);
    const travel = 64 * dt;
    if (distance <= travel) {
      this.x = targetX;
      this.y = targetY;
      this.tx = next.x;
      this.ty = next.y;
      this.path.shift();
    } else {
      this.x += (dx / distance) * travel;
      this.y += (dy / distance) * travel;
    }
  }
}

class DemoRealtime {
  constructor(profile) {
    this.profile = profile;
    this.demo = true;
    this.x = 0;
    this.y = 0;
    this.frame = 0;
    this.bots = [];
    this.handlers = null;
    this.loadout = profile.loadout;
    this.emote = '';
    this.emoteUntil = 0;
    this.peers = new Map();
    this.roomId = 'lobby';
    this.lastCast = 0;
    this.channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('jrpr-lobby-demo');
    this.onPeerMessage = (event) => this.onPeer(event.data);
    this.channel?.addEventListener('message', this.onPeerMessage);
  }

  onPeer(data) {
    if (!data || data.id === this.profile.id || data.room !== this.roomId) return;
    this.peers.set(data.id, { ...data, seen: performance.now() });
    this.handlers?.onPresence?.(this.people());
    this.handlers?.onMove?.(data);
  }

  setLoadout(loadout) {
    this.loadout = loadout;
    this.cast();
  }

  setEmote(id) {
    this.emote = id || '';
    this.emoteUntil = performance.now() + 4600;
    this.cast();
  }

  activeEmote() {
    return performance.now() < this.emoteUntil ? this.emote : '';
  }

  cast() {
    this.channel?.postMessage({
      id: this.profile.id,
      name: this.profile.nickname,
      emoji: this.profile.emoji,
      room: this.roomId,
      x: this.x,
      y: this.y,
      loadout: this.loadout,
      emote: this.activeEmote(),
    });
  }

  enter(roomId, map, handlers) {
    this.roomId = roomId;
    this.handlers = handlers;
    const specs = roomId === 'trading' ? TRADING_BOTS : LOBBY_BOTS;
    this.bots = specs
      .filter((spec) => !map.blocked[spec.ty * map.width + spec.tx])
      .map((spec) => new Bot(spec, map));
    handlers.onMode?.(true);
    handlers.onPresence?.(this.people());
    let last = performance.now();
    let acc = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      acc += dt;
      for (const bot of this.bots) bot.update(dt);
      if (acc >= 0.05) {
        acc = 0;
        const now = performance.now();
        for (const [id, peer] of this.peers) {
          if (now - peer.seen > 5000) this.peers.delete(id);
        }
        for (const bot of this.bots) handlers.onMove?.({ id: bot.id, x: bot.x, y: bot.y, loadout: bot.loadout });
        if (now - this.lastCast > 120) {
          this.lastCast = now;
          this.cast();
        }
      }
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
    return () => this.leave();
  }

  people() {
    return [
      {
        id: this.profile.id,
        name: this.profile.nickname,
        emoji: this.profile.emoji,
        loadout: this.loadout,
        status: 'en_linea',
        x: this.x,
        y: this.y,
      },
      ...this.bots.map((bot) => ({
        id: bot.id,
        name: bot.name,
        emoji: bot.emoji,
        loadout: bot.loadout,
        status: bot.status,
        x: bot.x,
        y: bot.y,
      })),
      ...[...this.peers.values()].map((peer) => ({
        id: peer.id,
        name: peer.name || 'Invitado',
        emoji: peer.emoji || '🎯',
        loadout: peer.loadout,
        status: 'en_linea',
        x: peer.x,
        y: peer.y,
      })),
    ];
  }

  push(x, y) {
    this.x = x;
    this.y = y;
  }

  leave() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.bots = [];
  }

  close() {
    this.leave();
    this.channel?.removeEventListener('message', this.onPeerMessage);
    this.channel?.close();
    this.channel = null;
  }
}

class LiveRealtime {
  constructor(profile, supabase) {
    this.profile = profile;
    this.supabase = supabase;
    this.demo = false;
    this.x = 0;
    this.y = 0;
    this.channel = null;
    this.fallback = null;
    this.lastSent = 0;
    this.lastTrack = 0;
    this.ready = false;
    this.loadout = profile.loadout;
    this.emote = '';
    this.emoteUntil = 0;
  }

  setLoadout(loadout) {
    this.loadout = loadout;
    if (this.fallback) return this.fallback.setLoadout(loadout);
    if (this.ready) this.channel.track(this.payload());
  }

  setEmote(id) {
    this.emote = id || '';
    this.emoteUntil = Date.now() + 4600;
    if (this.fallback) return this.fallback.setEmote(id);
    this.push(this.x, this.y, true);
  }

  activeEmote() {
    return Date.now() < this.emoteUntil ? this.emote : '';
  }

  payload() {
    return {
      name: this.profile.nickname,
      emoji: this.profile.emoji,
      status: 'en_linea',
      x: this.x,
      y: this.y,
      loadout: this.loadout,
      emote: this.activeEmote(),
    };
  }

  enter(roomId, map, handlers) {
    this.handlers = handlers;
    this.map = map;
    this.roomId = roomId;
    const channel = this.supabase.channel(`jrpr-${roomId}`, {
      config: {
        presence: { key: this.profile.id },
        broadcast: { self: false },
      },
    });
    this.channel = channel;

    channel.on('presence', { event: 'sync' }, () => {
      if (this.fallback) return;
      const state = channel.presenceState();
      const people = [];
      for (const [id, sessions] of Object.entries(state)) {
        const meta = sessions?.[0] || {};
        people.push({
          id,
          name: meta.name || 'Invitado',
          emoji: meta.emoji || '🎯',
          loadout: meta.loadout,
          emote: meta.emote || '',
          status: meta.status || 'en_linea',
          x: Number(meta.x) || 0,
          y: Number(meta.y) || 0,
        });
      }
      handlers.onPresence?.(people);
    });

    channel.on('broadcast', { event: 'pos' }, ({ payload }) => {
      if (this.fallback || !payload || payload.id === this.profile.id) return;
      handlers.onMove?.(payload);
    });

    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        this.ready = true;
        channel.track(this.payload());
        this.lastTrack = performance.now();
        handlers.onMode?.(false);
      }
      if ((status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') && !this.fallback) {
        this.useDemo();
      }
    });

    return () => this.leave();
  }

  useDemo() {
    if (this.fallback) return;
    this.ready = false;
    const handlers = this.handlers;
    if (this.channel) {
      this.supabase.removeChannel(this.channel);
      this.channel = null;
    }
    this.fallback = new DemoRealtime(this.profile);
    this.fallback.push(this.x, this.y);
    this.fallback.enter(this.roomId, this.map, handlers);
    handlers?.onMode?.(true);
  }

  push(x, y, force = false) {
    this.x = x;
    this.y = y;
    if (this.fallback) {
      this.fallback.push(x, y);
      return;
    }
    if (!this.ready || !this.channel) return;
    const now = performance.now();
    if (!force && now - this.lastSent < 90) return;
    this.lastSent = now;
    this.channel.send({
      type: 'broadcast',
      event: 'pos',
      payload: {
        id: this.profile.id,
        x,
        y,
        loadout: this.loadout,
        emote: this.activeEmote(),
      },
    });
    if (now - this.lastTrack > 2000) {
      this.lastTrack = now;
      this.channel.track(this.payload());
    }
  }

  leave() {
    this.fallback?.close();
    this.fallback = null;
    this.ready = false;
    if (this.channel) {
      this.supabase.removeChannel(this.channel);
      this.channel = null;
    }
  }

  close() {
    this.leave();
  }
}

export function createRealtime(profile) {
  const supabase = profile.mode === 'supabase' ? getSupabase() : null;
  if (!supabase) return new DemoRealtime(profile);
  return new LiveRealtime(profile, supabase);
}
