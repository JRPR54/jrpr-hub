import { createToken } from './avatar.js';
import { reducedMotion } from '../config.js';

export function createRemotes(scene) {
  const items = new Map();

  return {
    sync(list, selfId) {
      const alive = new Set();
      for (const person of list) {
        if (!person || person.id === selfId) continue;
        alive.add(person.id);
        let item = items.get(person.id);
        if (!item) {
          const token = createToken(scene, person.x, person.y, {
            emoji: person.emoji || '🎯',
            name: person.name || 'Invitado',
          });
          item = { token, x: person.x, y: person.y, moved: false };
          items.set(person.id, item);
        } else if (!item.moved && Number.isFinite(person.x) && Number.isFinite(person.y)) {
          item.x = person.x;
          item.y = person.y;
        }
      }
      for (const [id, item] of items) {
        if (alive.has(id)) continue;
        item.token.destroy();
        items.delete(id);
      }
    },
    move(payload) {
      if (!payload?.id) return;
      const item = items.get(payload.id);
      if (!item) return;
      item.x = payload.x;
      item.y = payload.y;
      item.moved = true;
    },
    update(dt) {
      const snap = reducedMotion();
      const gain = snap ? 1 : 1 - Math.exp(-10 * dt);
      for (const item of items.values()) {
        const dx = item.x - item.token.x;
        const dy = item.y - item.token.y;
        if (Math.hypot(dx, dy) > 240 || snap) {
          item.token.x = item.x;
          item.token.y = item.y;
        } else {
          item.token.x += dx * gain;
          item.token.y += dy * gain;
        }
        item.token.setDepth(100 + item.token.y);
      }
    },
    destroy() {
      for (const item of items.values()) item.token.destroy();
      items.clear();
    },
  };
}
