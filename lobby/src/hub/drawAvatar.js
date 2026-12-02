import { findItem } from './catalog.js';

export const GRID = {
  w: 64,
  h: 80,
  dirs: ['down', 'left', 'right', 'up'],
  frames: 4,
};

const INK = '#0b1a33';

export function paintPreview(canvas, loadout, dir = 'down', frame = 0) {
  const scale = canvas.dataset.scale ? Number(canvas.dataset.scale) : 2;
  canvas.width = GRID.w * scale;
  canvas.height = GRID.h * scale;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, GRID.w, GRID.h);
  drawFrame(ctx, loadout, dir, frame);
  return canvas;
}

export function drawSheet(loadout) {
  const canvas = document.createElement('canvas');
  canvas.width = GRID.w * GRID.frames;
  canvas.height = GRID.h * GRID.dirs.length;
  const ctx = canvas.getContext('2d');
  GRID.dirs.forEach((dir, row) => {
    for (let frame = 0; frame < GRID.frames; frame += 1) {
      ctx.save();
      ctx.translate(frame * GRID.w, row * GRID.h);
      drawFrame(ctx, loadout, dir, frame);
      ctx.restore();
    }
  });
  return canvas;
}

export function drawFrame(ctx, loadout, dir, frame) {
  const facing = dir === 'left' ? 'right' : dir;
  ctx.save();
  if (dir === 'left') {
    ctx.translate(GRID.w, 0);
    ctx.scale(-1, 1);
  }
  const bob = frame === 1 || frame === 3 ? -2 : 0;
  const swing = frame === 1 ? 3 : frame === 3 ? -3 : 0;
  const body = colorOf(loadout);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(32, 74, 14, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  leg(ctx, 24, 50 + bob, -swing, bottomColor(loadout));
  leg(ctx, 36, 50 + bob, swing, bottomColor(loadout));
  if (loadout.top === 'hoodie') hood(ctx, 32, 24 + bob, body);
  torso(ctx, loadout, 32, 42 + bob, body);
  arm(ctx, 16, 40 + bob, -swing, body, loadout);
  arm(ctx, 48, 40 + bob, swing, body, loadout);
  head(ctx, 32, 22 + bob, body, facing);
  hat(ctx, loadout, 32, 14 + bob, facing);
  if (facing !== 'up') badge(ctx, loadout, 38, 44 + bob);
  ctx.restore();
}

function colorOf(loadout) {
  return findItem('body', loadout.body)?.color || '#24509a';
}

function bottomColor(loadout) {
  return loadout.bottom === 'joggers' ? '#3e4856' : '#243656';
}

function leg(ctx, x, y, swing, color) {
  round(ctx, x - 5 + swing, y, 9, 18, 4, color);
  round(ctx, x - 5 + swing, y + 14, 10, 5, 2, '#141820');
}

function arm(ctx, x, y, swing, body, loadout) {
  const sleeve = loadout.top === 'formal' ? '#f4f1e8' : loadout.top === 'bomber' ? '#1a1a1a' : loadout.top === 'hoodie' ? INK : body;
  round(ctx, x - 4, y + swing, 8, 16, 4, sleeve);
}

function torso(ctx, loadout, x, y, body) {
  const top = loadout.top;
  const fill = top === 'formal' ? '#f7f4ec' : top === 'bomber' ? '#242424' : top === 'hoodie' ? INK : shade(body, -18);
  round(ctx, x - 14, y - 12, 28, 24, 8, fill);
  ctx.save();
  ctx.beginPath();
  roundPath(ctx, x - 14, y - 12, 28, 24, 8);
  ctx.clip();
  pattern(ctx, loadout.pattern, x - 14, y - 12, 28, 24);
  ctx.restore();
  if (top === 'hoodie') {
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(x - 1, y - 8, 2, 16);
  } else if (top === 'bomber') {
    ctx.fillStyle = '#c8102e';
    ctx.fillRect(x - 14, y + 8, 28, 4);
    ctx.fillRect(x - 14, y - 12, 28, 3);
  } else if (top === 'formal') {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 5, y + 10);
    ctx.lineTo(x - 5, y + 10);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(212,175,55,0.9)';
    ctx.fillRect(x - 6, y - 2, 12, 3);
  }
}

function hood(ctx, x, y) {
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x, y + 2, 15, Math.PI, 0);
  ctx.fill();
}

function head(ctx, x, y, body, facing) {
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.stroke();
  if (facing === 'up') return;
  ctx.fillStyle = INK;
  const shift = facing === 'right' ? 2 : 0;
  ctx.beginPath();
  ctx.arc(x - 4 + shift, y - 1, 1.5, 0, Math.PI * 2);
  ctx.arc(x + 4 + shift, y - 1, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x + shift, y + 4, 3, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

function hat(ctx, loadout, x, y, facing) {
  const id = loadout.hat;
  if (!id || id === 'none') return;
  if (id === 'cap' || id === 'pr') {
    ctx.fillStyle = id === 'pr' ? '#c8102e' : INK;
    ctx.beginPath();
    ctx.arc(x, y + 2, 12, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(x - 12, y + 1, 24, 4);
    if (facing !== 'up') {
      ctx.fillStyle = id === 'pr' ? '#0b1a33' : '#d4af37';
      ctx.fillRect(x + 2, y + 2, 14, 3);
    }
    if (id === 'pr') {
      ctx.fillStyle = '#f7f4ec';
      ctx.beginPath();
      ctx.arc(x - 6, y - 2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'visor') {
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(x - 8, y + 2, 16, 3);
    ctx.fillStyle = INK;
    ctx.fillRect(x + 4, y + 3, 14, 3);
  } else if (id === 'phones') {
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y + 4, 13, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.fillStyle = INK;
    round(ctx, x - 16, y + 2, 6, 10, 2, INK);
    round(ctx, x + 10, y + 2, 6, 10, 2, INK);
  }
}

function badge(ctx, loadout, x, y) {
  const id = loadout.badge;
  if (!id || id === 'none') return;
  ctx.fillStyle = id.startsWith('estudiante') ? '#d4af37' : id.startsWith('racha') ? '#c8102e' : '#f7f4ec';
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function pattern(ctx, id, x, y, w, h) {
  if (!id || id === 'none') return;
  ctx.save();
  ctx.globalAlpha = 0.45;
  if (id === 'rayas') {
    ctx.fillStyle = '#d4af37';
    for (let i = 0; i < h; i += 5) ctx.fillRect(x, y + i, w, 2);
  } else if (id === 'cuadros') {
    ctx.fillStyle = '#d4af37';
    for (let row = 0; row < h; row += 6) {
      for (let col = 0; col < w; col += 6) {
        if ((row + col) % 12 === 0) ctx.fillRect(x + col, y + row, 3, 3);
      }
    }
  } else if (id === 'vela') {
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(x + w / 2 - 2, y + 4, 4, 14);
    ctx.fillRect(x + w / 2 - 1, y + 2, 2, 18);
  } else if (id === 'camo') {
    ctx.fillStyle = '#0b1a33';
    ctx.beginPath();
    ctx.ellipse(x + 8, y + 8, 6, 4, 0.4, 0, Math.PI * 2);
    ctx.ellipse(x + 18, y + 14, 7, 4, -0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function round(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  roundPath(ctx, x, y, w, h, r);
  ctx.fill();
}

function roundPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function shade(hex, amount) {
  const num = Number.parseInt(hex.slice(1), 16);
  const channels = [16, 8, 0].map((shift) => {
    const value = (num >> shift) & 255;
    return Math.max(0, Math.min(255, value + amount));
  });
  return `rgb(${channels.join(',')})`;
}
