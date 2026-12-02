const SPEED = 148;

function tileOf(x, y, size) {
  return { x: Math.floor(x / size), y: Math.floor(y / size) };
}

function step(token, finder, size, dx, dy) {
  const nx = token.x + dx;
  const ny = token.y + dy;
  const cell = tileOf(nx, ny, size);
  if (!finder.walkable(cell.x, cell.y)) return false;
  token.x = nx;
  token.y = ny;
  return true;
}

export function attachPlayer(scene, { token, finder, tileSize }) {
  const keys = scene.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT', false, false);

  const player = {
    token,
    vx: 0,
    vy: 0,
    path: null,
    request: 0,
    tileSize,
    finder,
    clearPath() {
      this.path = null;
      this.request += 1;
    },
    async goTo(tx, ty) {
      const here = tileOf(token.x, token.y, tileSize);
      const request = ++this.request;
      let goal = { x: tx, y: ty };
      if (!finder.walkable(goal.x, goal.y)) {
        const close = finder.nearest(goal.x, goal.y);
        if (!close) return null;
        goal = close;
      }
      const raw = await finder.find(here.x, here.y, goal.x, goal.y);
      if (request !== this.request || !raw?.length) return null;
      const nodes = raw[0].x === here.x && raw[0].y === here.y ? raw.slice(1) : raw;
      this.path = nodes.map((node) => ({
        x: (node.x + 0.5) * tileSize,
        y: (node.y + 0.5) * tileSize,
      }));
      return goal;
    },
    update(dt) {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      const panelOpen = document.getElementById('panel') && !document.getElementById('panel').hidden;
      if (typing || panelOpen) {
        if (this.path) this.clearPath();
        this.vx = 0;
        this.vy = 0;
        return;
      }
      const x0 = token.x;
      const y0 = token.y;
      const left = keys.A.isDown || keys.LEFT.isDown;
      const right = keys.D.isDown || keys.RIGHT.isDown;
      const up = keys.W.isDown || keys.UP.isDown;
      const down = keys.S.isDown || keys.DOWN.isDown;
      let ix = (right ? 1 : 0) - (left ? 1 : 0);
      let iy = (down ? 1 : 0) - (up ? 1 : 0);

      if (ix !== 0 || iy !== 0) {
        if (this.path) this.clearPath();
        const length = Math.hypot(ix, iy) || 1;
        ix /= length;
        iy /= length;
        const distance = SPEED * dt;
        step(token, finder, tileSize, ix * distance, 0);
        step(token, finder, tileSize, 0, iy * distance);
      } else if (this.path?.length) {
        const target = this.path[0];
        const dx = target.x - token.x;
        const dy = target.y - token.y;
        const distance = Math.hypot(dx, dy);
        const travel = SPEED * dt;
        if (distance <= Math.max(travel, 2)) {
          token.x = target.x;
          token.y = target.y;
          this.path.shift();
        } else {
          const beforeX = token.x;
          const beforeY = token.y;
          step(token, finder, tileSize, (dx / distance) * travel, 0);
          step(token, finder, tileSize, 0, (dy / distance) * travel);
          if (token.x === beforeX && token.y === beforeY) this.path.shift();
        }
      }

      this.vx = token.x - x0;
      this.vy = token.y - y0;
      token.setDepth(100 + token.y);
    },
  };

  return player;
}
