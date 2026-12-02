import Phaser from 'phaser';
import { isPhone, reducedMotion } from '../config.js';
import { createCharacter, createToken, plaque } from './avatar.js';
import { createFinder } from './path.js';
import { attachPlayer } from './player.js';
import { createRemotes } from './remotes.js';

const TEXT_FONT = 'Inter, "Segoe UI", system-ui, sans-serif';

function propsOf(obj) {
  const out = {};
  const list = obj?.properties || [];
  if (Array.isArray(list)) {
    for (const entry of list) out[entry.name] = entry.value;
  } else {
    Object.assign(out, list);
  }
  return out;
}

function inside(tx, ty, rect) {
  return tx >= rect.tx && ty >= rect.ty && tx < rect.tx + rect.tw && ty < rect.ty + rect.th;
}

export class RoomScene extends Phaser.Scene {
  constructor(key) {
    super(key);
  }

  init(data) {
    this.arrival = data?.from || '';
  }

  create() {
    this.reduced = reducedMotion();
    this.profile = this.registry.get('profile');
    this.realtime = this.registry.get('realtime');
    this.hud = this.registry.get('hud');
    this.leaving = false;
    this.portalLock = this.time.now + 700;
    this.camSnap = true;
    this.monitors = [];

    const map = this.make.tilemap({ key: this.sys.settings.key });
    const tiles = map.addTilesetImage('jrpr', 'tiles');
    if (!tiles) throw new Error('No se encontró el tileset jrpr.');
    const floor = map.createLayer('suelo', tiles, 0, 0);
    const detail = map.createLayer('detalle', tiles, 0, 0);
    floor.setDepth(0);
    detail.setDepth(1);
    this.map = map;
    this.tile = map.tileWidth;

    const collision = map.getLayer('colision');
    const blocked = new Uint8Array(map.width * map.height);
    for (let y = 0; y < map.height; y += 1) {
      for (let x = 0; x < map.width; x += 1) {
        const cell = collision.data[y][x];
        const gid = typeof cell === 'number' ? cell : cell?.index;
        blocked[y * map.width + x] = gid >= 0 ? 1 : 0;
      }
    }
    this.finder = createFinder(blocked, map.width, map.height);
    this.blocked = blocked;

    const objects = map.getObjectLayer('objetos')?.objects || [];
    this.portals = [];
    this.locked = [];
    const ejemplos = [];
    let spawn = null;
    let spawnReturn = null;
    for (const obj of objects) {
      const props = propsOf(obj);
      const tx = Number(props.tx ?? Math.floor(obj.x / this.tile));
      const ty = Number(props.ty ?? Math.floor(obj.y / this.tile));
      if (obj.name === 'spawn') spawn = { tx, ty };
      if (obj.name === 'spawn-return') spawnReturn = { tx, ty };
      if (obj.type === 'portal' || obj.name === 'portal') {
        this.portals.push({
          tx,
          ty,
          tw: Number(props.tw ?? 1),
          th: Number(props.th ?? 1),
          to: props.to || 'lobby',
          label: props.label || '',
        });
      }
      if (obj.type === 'locked' || obj.name === 'cerrado') {
        this.locked.push({
          tx,
          ty,
          tw: Number(props.tw ?? 1),
          th: Number(props.th ?? 1),
          label: props.label || 'Próximamente',
        });
      }
      if (obj.type === 'ejemplo') ejemplos.push({ ...props, tx, ty });
    }

    const spot = this.arrival === 'trading' && spawnReturn ? spawnReturn : spawn;
    const startX = (spot.tx + 0.5) * this.tile;
    const startY = (spot.ty + 0.5) * this.tile;
    const token = createCharacter(this, startX, startY, {
      name: this.profile.nickname,
      loadout: this.profile.loadout,
      local: true,
    });
    this.player = attachPlayer(this, { token, finder: this.finder, tileSize: this.tile });

    this.dressRoom(ejemplos);
    this.remotes = createRemotes(this);
    this.hud.setRoom(this.sys.settings.key);
    this.realtime.push(startX, startY);
    this.leaveNet = this.realtime.enter(this.sys.settings.key, this.mapInfo(spot), {
      onPresence: (list) => {
        this.remotes.sync(list, this.profile.id);
        this.hud.setPeople(list, this.profile.id);
      },
      onMove: (payload) => this.remotes.move(payload),
      onMode: (demo) => this.hud.setMode(demo),
    });

    this.input.on('pointerdown', (pointer) => {
      if (pointer.button !== undefined && pointer.button !== 0) return;
      this.onPoint(pointer.worldX, pointer.worldY);
    });

    const camera = this.cameras.main;
    camera.useBounds = false;
    camera.setBackgroundColor('#0B1A33');
    if (!this.reduced) camera.fadeIn(240, 11, 26, 51);
    this.applyZoom();
    this.scale.on('resize', this.applyZoom, this);

    this.onLoadout = () => {
      const loadout = this.hub?.snapshot().loadout;
      if (!loadout) return;
      this.player.token.setLoadout(loadout);
      this.realtime.setLoadout?.(loadout);
    };
    this.onEmote = (event) => {
      this.player.token.setEmote(event.detail);
      this.realtime.setEmote?.(event.detail);
    };
    this.hub = this.registry.get('hub');
    document.addEventListener('jrpr-loadout', this.onLoadout);
    document.addEventListener('jrpr-emote', this.onEmote);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.applyZoom, this);
      document.removeEventListener('jrpr-loadout', this.onLoadout);
      document.removeEventListener('jrpr-emote', this.onEmote);
      this.leaveNet?.();
      this.leaveNet = null;
      this.remotes?.destroy();
    });
  }

  mapInfo(spot) {
    const reachable = new Set([`${spot.tx},${spot.ty}`]);
    const queue = [[spot.tx, spot.ty]];
    while (queue.length) {
      const [x, y] = queue.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const ny = y + dy;
        const key = `${nx},${ny}`;
        if (nx < 0 || ny < 0 || nx >= this.map.width || ny >= this.map.height || reachable.has(key)) continue;
        if (this.blocked[ny * this.map.width + nx]) continue;
        reachable.add(key);
        queue.push([nx, ny]);
      }
    }
    const interior = [];
    for (let y = 2; y < this.map.height - 2; y += 1) {
      for (let x = 2; x < this.map.width - 2; x += 1) {
        if (reachable.has(`${x},${y}`)) interior.push({ x, y });
      }
    }
    return {
      width: this.map.width,
      height: this.map.height,
      tile: this.tile,
      blocked: this.blocked,
      interior,
      spawnTx: spot.tx,
      spawnTy: spot.ty,
    };
  }

  dressRoom(ejemplos) {
    const glow = this.add.graphics().setDepth(2);
    glow.fillStyle(0xd4af37, 0.055);
    for (const portal of this.portals) {
      const cx = (portal.tx + portal.tw / 2) * this.tile;
      const cy = (portal.ty + 0.5) * this.tile;
      glow.fillCircle(cx, portal.ty === 0 ? cy + 70 : cy - 70, 90);
      const labelY = portal.ty === 0
        ? (portal.ty + 2.7) * this.tile
        : (portal.ty - 0.8) * this.tile;
      plaque(this, cx, labelY, portal.label || 'Puerta', { size: 15 });
      if (portal.ty === 0) {
        portal.th += 2;
      } else if (portal.ty + portal.th >= this.map.height) {
        portal.ty -= 2;
        portal.th += 2;
      }
    }
    for (const door of this.locked) {
      plaque(
        this,
        (door.tx + door.tw / 2) * this.tile,
        (door.ty + door.th + 0.55) * this.tile,
        door.label,
      );
    }

    if (this.sys.settings.key === 'trading') {
      plaque(this, this.map.widthInPixels / 2, 16, 'Trading Room', { size: 14 });
      plaque(this, this.map.widthInPixels / 2, 40, 'Datos con 10 min de retraso', { size: 12, color: '#D4AF37' });
    }


    for (const desk of ejemplos) {
      const x = (desk.tx + 0.5) * this.tile;
      const y = (desk.ty + 0.5) * this.tile;
      createToken(this, x, y, {
        emoji: desk.emoji || '🎯',
        name: 'Ejemplo',
        badge: 'EN TRADE',
      });
      this.addMonitor(desk);
    }
  }

  addMonitor(desk) {
    const screenW = Number(desk.screenW || 1);
    const screenH = Number(desk.screenH || 1);
    const cx = (Number(desk.screenTx) + screenW / 2) * this.tile;
    const cy = (Number(desk.screenTy) + screenH / 2) * this.tile;
    const narrow = screenW * this.tile < 48;
    const title = this.add.text(cx, cy - (narrow ? 2 : 5), 'Ejemplo', {
      fontFamily: TEXT_FONT,
      fontSize: narrow ? '8px' : '10px',
      color: '#D4AF37',
      fontStyle: '700',
    }).setOrigin(0.5).setResolution(2).setDepth(5);
    const code = this.add.text(cx, cy + (narrow ? 8 : 8), String(desk.code || 'EJEM'), {
      fontFamily: TEXT_FONT,
      fontSize: '8px',
      color: '#9AADC4',
      fontStyle: '600',
    }).setOrigin(0.5).setResolution(2).setDepth(5);
    this.monitors.push({ title, code, pulse: Math.random() * Math.PI * 2 });
  }

  applyZoom() {
    if (!this.map || !this.cameras.main) return;
    const parent = this.game.canvas?.parentElement;
    if (parent) {
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (width > 0 && height > 0 && (width !== this.scale.width || height !== this.scale.height)) {
        this.scale.resize(width, height);
      }
    }
    const viewW = this.scale.width;
    const viewH = this.scale.height;
    if (viewW < 10 || viewH < 10) return;
    const mapW = this.map.widthInPixels;
    const mapH = this.map.heightInPixels;
    let zoom;
    if (viewW <= 700) {
      const fitH = viewH / mapH;
      zoom = Math.min(1.15, Math.max(1, fitH * 0.98));
    } else {
      zoom = Math.min(viewW / mapW, viewH / mapH) * 0.94;
      zoom = Math.min(1.7, Math.max(1, zoom));
    }
    this.cameras.main.setZoom(zoom);
    this.camSnap = true;
  }

  onPoint(worldX, worldY) {
    if (this.leaving) return;
    const tx = Math.floor(worldX / this.tile);
    const ty = Math.floor(worldY / this.tile);
    if (this.locked.some((door) => inside(tx, ty, door))) {
      this.hud.flash('Próximamente. Esta puerta sigue cerrada.');
      return;
    }
    this.player.goTo(tx, ty).then((goal) => {
      if (!goal) {
        if (!this.finder.walkable(tx, ty)) return;
        this.hud.flash('No hay paso hasta allá.');
        return;
      }
      this.dropMarker((goal.x + 0.5) * this.tile, (goal.y + 0.5) * this.tile);
    });
  }

  dropMarker(x, y) {
    const marker = this.add.circle(x, y, 5, 0xd4af37, 0.22).setStrokeStyle(1, 0xd4af37, 0.85).setDepth(8);
    if (this.reduced) {
      this.time.delayedCall(180, () => marker.destroy());
      return;
    }
    this.tweens.add({
      targets: marker,
      alpha: 0,
      duration: 520,
      onComplete: () => marker.destroy(),
    });
  }

  update(_time, delta) {
    if (!this.player || this.leaving) return;
    const dt = Math.min(0.05, delta / 1000);
    this.player.update(dt);
    this.player.token.setMotion?.(this.player.vx, this.player.vy);
    this.player.token.tick?.(dt);
    this.remotes.update(dt);
    this.realtime.push(this.player.token.x, this.player.token.y);
    this.updateCamera(dt);
    this.updateHint();
    this.tryPortal();
    for (const monitor of this.monitors) {
      monitor.pulse += dt;
      const alpha = 0.78 + Math.sin(monitor.pulse * 1.4) * 0.22;
      monitor.title.setAlpha(alpha);
    }
  }

  updateCamera(dt) {
    const camera = this.cameras.main;
    const zoom = camera.zoom || 1;
    const width = camera.width;
    const height = camera.height;
    const halfW = width / 2;
    const halfH = height / 2;
    const mapW = this.map.widthInPixels;
    const mapH = this.map.heightInPixels;
    const visibleW = width / zoom;
    const visibleH = height / zoom;

    let sx;
    let sy;
    if (visibleW >= mapW) {
      sx = mapW / 2 - halfW;
    } else {
      const min = -halfW * (1 - 1 / zoom);
      const max = mapW - halfW * (1 + 1 / zoom);
      sx = Phaser.Math.Clamp(this.player.token.x - halfW, Math.min(min, max), Math.max(min, max));
    }
    if (visibleH >= mapH) {
      sy = mapH / 2 - halfH;
    } else {
      const min = -halfH * (1 - 1 / zoom);
      const max = mapH - halfH * (1 + 1 / zoom);
      sy = Phaser.Math.Clamp(this.player.token.y - halfH, Math.min(min, max), Math.max(min, max));
    }

    if (this.camSnap || this.reduced) {
      camera.setScroll(sx, sy);
      this.camSnap = false;
      return;
    }
    const gain = 1 - Math.exp(-8 * dt);
    camera.scrollX += (sx - camera.scrollX) * gain;
    camera.scrollY += (sy - camera.scrollY) * gain;
  }

  updateHint() {
    const px = this.player.token.x;
    const py = this.player.token.y;
    for (const door of this.locked) {
      const cx = (door.tx + door.tw / 2) * this.tile;
      const cy = (door.ty + door.th / 2) * this.tile;
      if (Math.hypot(px - cx, py - cy) < 88) {
        this.hud.setHint('Próximamente. Esta puerta sigue cerrada.');
        return;
      }
    }
    for (const portal of this.portals) {
      const cx = (portal.tx + portal.tw / 2) * this.tile;
      const cy = (portal.ty + portal.th / 2) * this.tile;
      if (Math.hypot(px - cx, py - cy) < 96) {
        const text = portal.to === 'trading'
          ? 'Camina a la puerta para entrar a Trading Room'
          : 'Camina a la puerta para volver al lobby';
        this.hud.setHint(text);
        return;
      }
    }
    this.hud.setHint(this.hud.defaultHint());
  }

  tryPortal() {
    if (this.time.now < this.portalLock) return;
    const cell = {
      x: Math.floor(this.player.token.x / this.tile),
      y: Math.floor(this.player.token.y / this.tile),
    };
    const portal = this.portals.find((door) => inside(cell.x, cell.y, door));
    if (!portal || !portal.to) return;
    this.leaveTo(portal.to);
  }

  leaveTo(dest) {
    if (this.leaving) return;
    this.leaving = true;
    this.player.clearPath();
    const go = () => this.scene.start(dest, { from: this.sys.settings.key });
    if (this.reduced) {
      go();
      return;
    }
    this.cameras.main.fadeOut(220, 11, 26, 51);
    this.cameras.main.once('camerafadeoutcomplete', go);
  }
}

export class LobbyScene extends RoomScene {
  constructor() {
    super('lobby');
  }
}

export class TradingScene extends RoomScene {
  constructor() {
    super('trading');
  }
}
