import { DEFAULT_LOADOUT, EMOTES, sanitizeLoadout } from '../hub/catalog.js';
import { GRID, drawSheet } from '../hub/drawAvatar.js';

const EMOJI_FONT = '"Noto Color Emoji", sans-serif';
const TEXT_FONT = 'Inter, "Segoe UI", system-ui, sans-serif';

export function createCharacter(scene, x, y, { name, loadout, local = false } = {}) {
  const container = scene.add.container(x, y);
  let current = sanitizeLoadout(loadout || DEFAULT_LOADOUT);
  let sprite = null;
  let facing = 'down';
  let frame = 0;
  let moving = false;
  let acc = 0;
  let emote = '';
  let emoteUntil = 0;

  const shadow = scene.add.graphics();
  shadow.fillStyle(0x000000, 0.28);
  shadow.fillEllipse(0, 10, 28, 8);

  const label = scene.add.text(0, 16, name, {
    fontFamily: TEXT_FONT,
    fontSize: '11px',
    color: '#F4F7FB',
    fontStyle: '600',
  }).setOrigin(0.5, 0).setResolution(2);
  const plateW = Math.max(46, label.width + 14);
  const plate = scene.add.graphics();
  plate.fillStyle(0x071226, 0.92);
  plate.fillRoundedRect(-plateW / 2, 14, plateW, 16, 8);
  plate.lineStyle(1, local ? 0xd4af37 : 0x31445f, 0.95);
  plate.strokeRoundedRect(-plateW / 2, 14, plateW, 16, 8);

  const bubble = scene.add.text(0, -62, '', {
    fontFamily: EMOJI_FONT,
    fontSize: '16px',
    color: '#F4F7FB',
    backgroundColor: '#0B1A33',
    padding: { x: 6, y: 3 },
  }).setOrigin(0.5).setResolution(2).setVisible(false);

  function applyTexture() {
    const key = `ava-${current.body}-${current.pattern}-${current.top}-${current.bottom}-${current.hat}-${current.badge}`;
    if (!scene.textures.exists(key)) {
      scene.textures.addSpriteSheet(key, drawSheet(current), {
        frameWidth: GRID.w,
        frameHeight: GRID.h,
      });
    }
    const index = Math.max(0, GRID.dirs.indexOf(facing)) * GRID.frames + (moving ? frame : 0);
    if (!sprite) sprite = scene.add.sprite(0, 6, key, index).setOrigin(0.5, 1);
    else sprite.setTexture(key, index);
  }

  applyTexture();
  container.add([shadow, sprite, plate, label, bubble]);

  container.setLoadout = (value) => {
    const next = sanitizeLoadout(value);
    if (['body', 'pattern', 'top', 'bottom', 'hat', 'badge'].every((slot) => next[slot] === current[slot])) return;
    current = next;
    applyTexture();
  };
  container.setMotion = (vx, vy) => {
    moving = Math.hypot(vx, vy) > 0.4;
    if (Math.abs(vx) > Math.abs(vy) && Math.abs(vx) > 0.2) facing = vx > 0 ? 'right' : 'left';
    else if (Math.abs(vy) > 0.2) facing = vy > 0 ? 'down' : 'up';
  };
  container.setEmote = (id) => {
    emote = id || '';
    emoteUntil = scene.time.now + 4600;
  };
  container.tick = (dt) => {
    if (moving) {
      acc += dt;
      if (acc > 0.14) {
        acc = 0;
        frame = (frame + 1) % GRID.frames;
      }
    } else {
      frame = 0;
      acc = 0;
    }
    const index = Math.max(0, GRID.dirs.indexOf(facing)) * GRID.frames + (moving ? frame : 0);
    sprite.setFrame(index);
    const spec = EMOTES.find((item) => item.id === emote);
    const show = spec && scene.time.now < emoteUntil;
    bubble.setVisible(Boolean(show));
    if (show) bubble.setText(spec.bubble);
  };
  container.setDepth(100 + y);
  return container;
}

export function createToken(scene, x, y, { emoji, name, badge = '', local = false } = {}) {
  const container = scene.add.container(x, y);

  const shadow = scene.add.graphics();
  shadow.fillStyle(0x000000, 0.32);
  shadow.fillEllipse(0, 15, 24, 8);

  const disc = scene.add.graphics();
  disc.fillStyle(0x0b1a33, 1);
  disc.fillCircle(0, 0, 16);
  disc.lineStyle(2, local ? 0xd4af37 : 0x8d7340, 1);
  disc.strokeCircle(0, 0, 16);

  const face = scene.add.text(0, 1, emoji, {
    fontFamily: EMOJI_FONT,
    fontSize: '20px',
  }).setOrigin(0.5).setResolution(2);

  const label = scene.add.text(0, 24, name, {
    fontFamily: TEXT_FONT,
    fontSize: '11px',
    color: '#F4F7FB',
    fontStyle: '600',
  }).setOrigin(0.5, 0).setResolution(2);

  const plateW = Math.max(46, label.width + 14);
  const plate = scene.add.graphics();
  plate.fillStyle(0x071226, 0.92);
  plate.fillRoundedRect(-plateW / 2, 22, plateW, 16, 8);
  plate.lineStyle(1, local ? 0xd4af37 : 0x31445f, 0.95);
  plate.strokeRoundedRect(-plateW / 2, 22, plateW, 16, 8);

  container.add([shadow, disc, face, plate, label]);

  if (badge) {
    const badgeText = scene.add.text(0, -31, badge, {
      fontFamily: TEXT_FONT,
      fontSize: '9px',
      color: '#FFFFFF',
      fontStyle: '700',
    }).setOrigin(0.5).setResolution(2);
    const badgeW = badgeText.width + 12;
    const badgeBg = scene.add.graphics();
    badgeBg.fillStyle(0xc8102e, 1);
    badgeBg.fillRoundedRect(-badgeW / 2, -39, badgeW, 14, 7);
    container.add([badgeBg, badgeText]);
  }

  container.setDepth(100 + y);
  return container;
}

export function plaque(scene, x, y, text, { color = '#D4AF37', size = 13 } = {}) {
  const label = scene.add.text(x, y, text, {
    fontFamily: TEXT_FONT,
    fontSize: `${size}px`,
    color,
    fontStyle: '700',
  }).setOrigin(0.5).setResolution(2).setDepth(7);

  const w = label.width + 16;
  const h = label.height + 8;
  const bg = scene.add.graphics().setDepth(6);
  bg.fillStyle(0x071226, 0.88);
  bg.fillRoundedRect(x - w / 2, y - h / 2, w, h, 8);
  const stroke = String(color).toLowerCase() === '#c8102e' ? 0xc8102e : 0xd4af37;
  bg.lineStyle(1, stroke, 0.7);
  bg.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 8);
  return label;
}
