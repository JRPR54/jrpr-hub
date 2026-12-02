import EasyStar from 'easystarjs';

function createEasyStar() {
  const root = EasyStar?.js ? EasyStar : EasyStar?.default;
  if (root?.js) return new root.js();
  throw new Error('No se pudo iniciar el pathfinding.');
}

export function createFinder(blocked, width, height) {
  const grid = [];
  for (let y = 0; y < height; y += 1) {
    const row = [];
    for (let x = 0; x < width; x += 1) row.push(blocked[y * width + x] ? 1 : 0);
    grid.push(row);
  }

  const easystar = createEasyStar();
  easystar.setGrid(grid);
  easystar.setAcceptableTiles([0]);
  easystar.enableDiagonals();
  easystar.disableCornerCutting();
  easystar.setIterationsPerCalculation(4000);

  function walkable(x, y) {
    if (x < 0 || y < 0 || x >= width || y >= height) return false;
    return blocked[y * width + x] === 0;
  }

  function find(sx, sy, tx, ty) {
    if (!walkable(sx, sy) || !walkable(tx, ty)) return Promise.resolve(null);
    return new Promise((resolve) => {
      easystar.findPath(sx, sy, tx, ty, (path) => resolve(path));
      easystar.calculate();
    });
  }

  function nearest(tx, ty) {
    if (walkable(tx, ty)) return { x: tx, y: ty };
    for (let radius = 1; radius <= 5; radius += 1) {
      for (let dy = -radius; dy <= radius; dy += 1) {
        for (let dx = -radius; dx <= radius; dx += 1) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== radius) continue;
          if (walkable(tx + dx, ty + dy)) return { x: tx + dx, y: ty + dy };
        }
      }
    }
    return null;
  }

  return { walkable, find, nearest };
}
