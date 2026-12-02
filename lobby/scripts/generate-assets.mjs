/**
 * Genera el tileset (PNG propio, sin assets con copyright) y los mapas Tiled
 * del lobby y de la Trading Room. También comprueba que el spawn llegue a la puerta.
 *
 *   node scripts/generate-assets.mjs
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tilesDir = join(root, 'public', 'tiles');
const mapsDir = join(root, 'public', 'maps');

const TILE = 32;
const COLS = 8;
const TILE_COUNT = 16;

const G = {
  FLOOR: 1,
  FLOOR_B: 2,
  PATH: 3,
  RUG: 4,
  WALL_N: 5,
  WALL_S: 6,
  WALL_W: 7,
  WALL_E: 8,
  WALL: 9,
  DOOR_L: 10,
  DOOR_R: 11,
  LOCK_L: 12,
  LOCK_R: 13,
  COLUMN: 14,
  DESK: 15,
  SCREEN: 16,
};

function hex(value) {
  const n = Number.parseInt(value.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i];
    for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

function encodePNG(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function makeSurface(width, height) {
  const data = Buffer.alloc(width * height * 4, 0);
  function px(x, y, color, a = 255) {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const [r, g, b] = hex(color);
    const i = (y * width + x) * 4;
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = a;
  }
  function fill(x, y, w, h, color, a = 255) {
    for (let yy = 0; yy < h; yy += 1) {
      for (let xx = 0; xx < w; xx += 1) px(x + xx, y + yy, color, a);
    }
  }
  return { data, px, fill };
}

function drawTileset() {
  const width = COLS * TILE;
  const height = Math.ceil(TILE_COUNT / COLS) * TILE;
  const s = makeSurface(width, height);
  const origin = (gid) => {
    const index = gid - 1;
    return [(index % COLS) * TILE, Math.floor(index / COLS) * TILE];
  };

  function floorTile(gid, base) {
    const [ox, oy] = origin(gid);
    s.fill(ox, oy, TILE, TILE, base);
    for (let i = 0; i < TILE; i += 1) {
      s.px(ox + i, oy + TILE - 1, '#1E4A78');
      s.px(ox + TILE - 1, oy + i, '#1E4A78');
    }
  }

  floorTile(G.FLOOR, '#102646');
  floorTile(G.FLOOR_B, '#0C1E3C');
  floorTile(G.PATH, '#1A4574');
  floorTile(G.RUG, '#1A335C');

  function wall(gid, edge) {
    const [ox, oy] = origin(gid);
    s.fill(ox, oy, TILE, TILE, '#07111F');
    s.fill(ox + 1, oy + 1, TILE - 2, TILE - 2, '#0A172B');
    if (edge === 's') s.fill(ox, oy + TILE - 2, TILE, 2, '#D4AF37');
    if (edge === 'n') s.fill(ox, oy, TILE, 2, '#D4AF37');
    if (edge === 'e') s.fill(ox + TILE - 2, oy, 2, TILE, '#D4AF37');
    if (edge === 'w') s.fill(ox, oy, 2, TILE, '#D4AF37');
  }
  wall(G.WALL_N, 's');
  wall(G.WALL_S, 'n');
  wall(G.WALL_W, 'e');
  wall(G.WALL_E, 'w');
  wall(G.WALL, null);

  function doubleDoor(gid, side, locked) {
    const [ox, oy] = origin(gid);
    s.fill(ox, oy, TILE, TILE, '#07111F');
    const frame = locked ? '#A6842E' : '#D4AF37';
    s.fill(ox + 2, oy + 2, TILE - 4, TILE - 4, frame);
    s.fill(ox + 5, oy + 5, TILE - 10, TILE - 10, '#16345C');
    if (side === 'l') s.fill(ox + TILE - 2, oy + 8, 2, TILE - 16, frame);
    else s.fill(ox, oy + 8, 2, TILE - 16, frame);
    const handleX = side === 'l' ? ox + TILE - 8 : ox + 6;
    s.fill(handleX, oy + 15, 3, 5, frame);
    if (locked) s.fill(ox + 6, oy + 14, TILE - 12, 3, '#C8102E');
  }
  doubleDoor(G.DOOR_L, 'l', false);
  doubleDoor(G.DOOR_R, 'r', false);
  doubleDoor(G.LOCK_L, 'l', true);
  doubleDoor(G.LOCK_R, 'r', true);

  {
    const [ox, oy] = origin(G.COLUMN);
    s.fill(ox, oy, TILE, TILE, '#102646');
    s.fill(ox + 8, oy + 4, 16, 24, '#0A1628');
    s.fill(ox + 8, oy + 4, 16, 3, '#D4AF37');
    s.fill(ox + 8, oy + 25, 16, 3, '#07111F');
  }

  {
    const [ox, oy] = origin(G.DESK);
    s.fill(ox, oy, TILE, TILE, '#10203A');
    s.fill(ox + 2, oy + 3, TILE - 4, 22, '#1A3358');
    s.fill(ox + 2, oy + 3, TILE - 4, 1, '#D4AF37');
    s.fill(ox + 2, oy + 24, TILE - 4, 5, '#0A1628');
  }

  {
    const [ox, oy] = origin(G.SCREEN);
    s.fill(ox, oy, TILE, TILE, '#050B16');
    s.fill(ox + 1, oy + 1, TILE - 2, TILE - 2, '#1A3358');
    s.fill(ox + 3, oy + 3, TILE - 6, TILE - 6, '#071422');
    s.fill(ox + 6, oy + 8, 20, 1, '#D4AF37');
    s.fill(ox + 6, oy + 12, 20, 1, '#8C7330');
    s.fill(ox + 6, oy + 16, 20, 1, '#8C7330');
    s.fill(ox + 8, oy + 24, 3, 3, '#D4AF37');
    s.fill(ox + 14, oy + 25, 3, 2, '#1C3358');
    s.fill(ox + 20, oy + 25, 3, 2, '#1C3358');
  }

  return encodePNG(width, height, s.data);
}

function blank(w, h, gid = 0) {
  return Array.from({ length: w * h }, () => gid);
}

function at(x, y, w) {
  return y * w + x;
}

function paintInterior(floor, w, h) {
  for (let y = 1; y < h - 1; y += 1) {
    for (let x = 1; x < w - 1; x += 1) {
      floor[at(x, y, w)] = (x + y) % 2 === 0 ? G.FLOOR : G.FLOOR_B;
    }
  }
}

function paintBorder(floor, collision, w, h) {
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1;
      if (!edge) continue;
      const corner = (x === 0 || x === w - 1) && (y === 0 || y === h - 1);
      let gid = G.WALL;
      if (!corner && y === 0) gid = G.WALL_N;
      else if (!corner && y === h - 1) gid = G.WALL_S;
      else if (!corner && x === 0) gid = G.WALL_W;
      else if (!corner && x === w - 1) gid = G.WALL_E;
      floor[at(x, y, w)] = gid;
      collision[at(x, y, w)] = gid;
    }
  }
}

function stamp(layer, w, x, y, gid) {
  layer[at(x, y, w)] = gid;
}

function rect(layer, w, x, y, rw, rh, gid) {
  for (let yy = 0; yy < rh; yy += 1) {
    for (let xx = 0; xx < rw; xx += 1) stamp(layer, w, x + xx, y + yy, gid);
  }
}

function reachable(collision, w, h, sx, sy) {
  const seen = new Set();
  const q = [[sx, sy]];
  seen.add(`${sx},${sy}`);
  while (q.length) {
    const [x, y] = q.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      const key = `${nx},${ny}`;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h || seen.has(key)) continue;
      if (collision[at(nx, ny, w)] !== 0) continue;
      seen.add(key);
      q.push([nx, ny]);
    }
  }
  return seen;
}

function tilesetEmbed() {
  return {
    columns: COLS,
    firstgid: 1,
    image: '../tiles/jrpr-tiles.png',
    imageheight: Math.ceil(TILE_COUNT / COLS) * TILE,
    imagewidth: COLS * TILE,
    margin: 0,
    name: 'jrpr',
    spacing: 0,
    tilecount: TILE_COUNT,
    tileheight: TILE,
    tilewidth: TILE,
  };
}

function prop(name, type, value) {
  return { name, type, value };
}

let objectSeq = 1;
function point(name, type, tx, ty, extra = []) {
  const id = objectSeq;
  objectSeq += 1;
  return {
    id,
    name,
    type,
    x: tx * TILE,
    y: ty * TILE,
    width: TILE,
    height: TILE,
    rotation: 0,
    visible: true,
    properties: [prop('tx', 'int', tx), prop('ty', 'int', ty), ...extra],
  };
}

function tileLayer(id, name, w, h, data, visible = true) {
  return {
    id,
    name,
    type: 'tilelayer',
    x: 0,
    y: 0,
    width: w,
    height: h,
    opacity: 1,
    visible,
    data,
  };
}

function buildMap({ name, w, h, floor, detail, collision, objects, properties }) {
  return {
    compressionlevel: -1,
    width: w,
    height: h,
    infinite: false,
    orientation: 'orthogonal',
    renderorder: 'right-down',
    tiledversion: '1.10.2',
    tilewidth: TILE,
    tileheight: TILE,
    type: 'map',
    version: '1.10',
    nextlayerid: 5,
    nextobjectid: objectSeq,
    properties,
    tilesets: [tilesetEmbed()],
    layers: [
      tileLayer(1, 'suelo', w, h, floor),
      tileLayer(2, 'detalle', w, h, detail),
      tileLayer(3, 'colision', w, h, collision, false),
      {
        id: 4,
        name: 'objetos',
        type: 'objectgroup',
        visible: true,
        opacity: 1,
        x: 0,
        y: 0,
        objects,
      },
    ],
    meta: { name },
  };
}

function buildLobby() {
  const w = 26;
  const h = 18;
  const floor = blank(w, h);
  const detail = blank(w, h);
  const collision = blank(w, h);
  paintInterior(floor, w, h);
  paintBorder(floor, collision, w, h);

  for (let y = 1; y <= 4; y += 1) {
    for (let x = 1; x <= 10; x += 1) floor[at(x, y, w)] = G.FLOOR_B;
  }
  for (let x = 1; x <= 9; x += 1) {
    floor[at(x, 5, w)] = G.WALL_N;
    collision[at(x, 5, w)] = G.WALL_N;
  }
  for (let y = 1; y <= 5; y += 1) {
    floor[at(9, y, w)] = G.WALL_W;
    collision[at(9, y, w)] = G.WALL_W;
  }
  floor[at(4, 5, w)] = G.LOCK_L;
  floor[at(5, 5, w)] = G.LOCK_R;
  collision[at(4, 5, w)] = G.LOCK_L;
  collision[at(5, 5, w)] = G.LOCK_R;
  detail[at(3, 2, w)] = G.COLUMN;

  floor[at(12, 0, w)] = G.DOOR_L;
  floor[at(13, 0, w)] = G.DOOR_R;
  collision[at(12, 0, w)] = 0;
  collision[at(13, 0, w)] = 0;
  for (let y = 1; y <= 9; y += 1) {
    floor[at(12, y, w)] = G.PATH;
    floor[at(13, y, w)] = G.PATH;
  }
  for (let y = 10; y <= 13; y += 1) {
    for (let x = 10; x <= 15; x += 1) floor[at(x, y, w)] = G.RUG;
  }

  for (const [x, y] of [[8, 8], [8, 12], [17, 8], [17, 12]]) {
    detail[at(x, y, w)] = G.COLUMN;
    collision[at(x, y, w)] = G.COLUMN;
  }

  objectSeq = 1;
  const objects = [
    point('spawn', 'spawn', 12, 12),
    point('spawn-return', 'spawn', 12, 3, [prop('role', 'string', 'return')]),
    point('portal', 'portal', 12, 0, [
      prop('tw', 'int', 2),
      prop('th', 'int', 1),
      prop('to', 'string', 'trading'),
      prop('label', 'string', 'Trading Room'),
    ]),
    point('cerrado', 'locked', 4, 5, [
      prop('tw', 'int', 2),
      prop('th', 'int', 1),
      prop('label', 'string', 'Próximamente'),
    ]),
  ];

  const seen = reachable(collision, w, h, 12, 12);
  if (!seen.has('12,0') || !seen.has('13,0')) {
    throw new Error('Lobby: el spawn no llega a la puerta de Trading Room');
  }
  if (seen.has('3,2')) throw new Error('Lobby: el ala cerrada no debería ser accesible');
  if (collision[at(12, 12, w)] !== 0) throw new Error('Lobby: el spawn está bloqueado');

  return buildMap({
    name: 'lobby',
    w,
    h,
    floor,
    detail,
    collision,
    objects,
    properties: [
      prop('titulo', 'string', 'Lobby'),
      prop('sala', 'string', 'lobby'),
    ],
  });
}

function buildTrading() {
  const w = 26;
  const h = 18;
  const floor = blank(w, h);
  const detail = blank(w, h);
  const collision = blank(w, h);
  paintInterior(floor, w, h);
  paintBorder(floor, collision, w, h);

  for (let y = 11; y <= 14; y += 1) {
    for (let x = 10; x <= 15; x += 1) floor[at(x, y, w)] = G.RUG;
  }
  for (let y = 15; y <= 16; y += 1) {
    floor[at(12, y, w)] = G.PATH;
    floor[at(13, y, w)] = G.PATH;
  }

  floor[at(12, h - 1, w)] = G.DOOR_L;
  floor[at(13, h - 1, w)] = G.DOOR_R;
  collision[at(12, h - 1, w)] = 0;
  collision[at(13, h - 1, w)] = 0;

  const stations = [
    { x: 2, y: 1, avatarX: 2, avatarY: 4, emoji: '🎯', code: 'EJEM-1' },
    { x: 7, y: 1, avatarX: 7, avatarY: 4, emoji: '💎', code: 'EJEM-2' },
    { x: 18, y: 1, avatarX: 18, avatarY: 4, emoji: '🚀', code: 'EJEM-3' },
    { x: 2, y: 16, avatarX: 2, avatarY: 13, emoji: '👑', code: 'EJEM-4', face: 'north' },
    { x: 20, y: 16, avatarX: 20, avatarY: 13, emoji: '⚡', code: 'EJEM-5', face: 'north' },
    { x: 24, y: 7, avatarX: 21, avatarY: 7, emoji: '🦅', code: 'EJEM-6', vertical: true },
  ];

  for (const station of stations) {
    if (station.vertical) {
      detail[at(station.x, station.y, w)] = G.SCREEN;
      detail[at(station.x, station.y + 1, w)] = G.SCREEN;
      collision[at(station.x, station.y, w)] = G.SCREEN;
      collision[at(station.x, station.y + 1, w)] = G.SCREEN;
      detail[at(station.x - 1, station.y, w)] = G.DESK;
      detail[at(station.x - 1, station.y + 1, w)] = G.DESK;
      collision[at(station.x - 1, station.y, w)] = G.DESK;
      collision[at(station.x - 1, station.y + 1, w)] = G.DESK;
    } else if (station.face === 'north') {
      detail[at(station.x, station.y, w)] = G.SCREEN;
      detail[at(station.x + 1, station.y, w)] = G.SCREEN;
      collision[at(station.x, station.y, w)] = G.SCREEN;
      collision[at(station.x + 1, station.y, w)] = G.SCREEN;
      detail[at(station.x, station.y - 1, w)] = G.DESK;
      detail[at(station.x + 1, station.y - 1, w)] = G.DESK;
      collision[at(station.x, station.y - 1, w)] = G.DESK;
      collision[at(station.x + 1, station.y - 1, w)] = G.DESK;
    } else {
      detail[at(station.x, station.y, w)] = G.SCREEN;
      detail[at(station.x + 1, station.y, w)] = G.SCREEN;
      collision[at(station.x, station.y, w)] = G.SCREEN;
      collision[at(station.x + 1, station.y, w)] = G.SCREEN;
      detail[at(station.x, station.y + 1, w)] = G.DESK;
      detail[at(station.x + 1, station.y + 1, w)] = G.DESK;
      collision[at(station.x, station.y + 1, w)] = G.DESK;
      collision[at(station.x + 1, station.y + 1, w)] = G.DESK;
    }
    collision[at(station.avatarX, station.avatarY, w)] = G.COLUMN;
  }

  objectSeq = 1;
  const objects = [
    point('spawn', 'spawn', 12, 11),
    point('portal', 'portal', 12, h - 1, [
      prop('tw', 'int', 2),
      prop('th', 'int', 1),
      prop('to', 'string', 'lobby'),
      prop('label', 'string', 'Lobby'),
    ]),
  ];

  for (const station of stations) {
    const screenW = station.vertical ? 1 : 2;
    const screenH = station.vertical ? 2 : 1;
    objects.push(point('ejemplo', 'ejemplo', station.avatarX, station.avatarY, [
      prop('emoji', 'string', station.emoji),
      prop('code', 'string', station.code),
      prop('screenTx', 'int', station.x),
      prop('screenTy', 'int', station.y),
      prop('screenW', 'int', screenW),
      prop('screenH', 'int', screenH),
    ]));
  }

  const seen = reachable(collision, w, h, 12, 11);
  if (!seen.has(`12,${h - 1}`)) throw new Error('Trading: el spawn no llega a la puerta del lobby');
  for (const station of stations) {
    if (seen.has(`${station.avatarX},${station.avatarY}`)) {
      throw new Error(`Trading: el puesto ${station.code} no debería ser caminable`);
    }
  }
  if (!seen.has('12,4') || !seen.has('20,7') || !seen.has('4,12')) {
    throw new Error('Trading: el pasillo principal quedó cortado');
  }

  return buildMap({
    name: 'trading',
    w,
    h,
    floor,
    detail,
    collision,
    objects,
    properties: [
      prop('titulo', 'string', 'Trading Room'),
      prop('subtitulo', 'string', 'Sala de ejemplo'),
      prop('sala', 'string', 'trading'),
    ],
  });
}

function ascii(map) {
  const w = map.width;
  const h = map.height;
  const floor = map.layers[0].data;
  const detail = map.layers[1].data;
  const collision = map.layers[2].data;
  const lines = [];
  for (let y = 0; y < h; y += 1) {
    let line = '';
    for (let x = 0; x < w; x += 1) {
      const i = at(x, y, w);
      const d = detail[i];
      const f = floor[i];
      let ch = collision[i] ? '#' : '.';
      if (f === G.PATH) ch = '+';
      if (f === G.RUG && !collision[i]) ch = ',';
      if (f === G.DOOR_L || f === G.DOOR_R) ch = 'D';
      if (f === G.LOCK_L || f === G.LOCK_R) ch = 'L';
      if (d === G.COLUMN) ch = 'C';
      if (d === G.DESK) ch = 'K';
      if (d === G.SCREEN) ch = 'S';
      if (collision[i] && d === 0 && f !== G.LOCK_L && f !== G.LOCK_R && ch === '#') ch = '#';
      line += ch;
    }
    lines.push(line);
  }
  return lines.join('\n');
}

mkdirSync(tilesDir, { recursive: true });
mkdirSync(mapsDir, { recursive: true });

const png = drawTileset();
writeFileSync(join(tilesDir, 'jrpr-tiles.png'), png);

const tileset = {
  columns: COLS,
  image: 'jrpr-tiles.png',
  imageheight: Math.ceil(TILE_COUNT / COLS) * TILE,
  imagewidth: COLS * TILE,
  margin: 0,
  name: 'jrpr',
  spacing: 0,
  tilecount: TILE_COUNT,
  tileheight: TILE,
  tilewidth: TILE,
  type: 'tileset',
  version: '1.10',
  tiledversion: '1.10.2',
};
writeFileSync(join(tilesDir, 'jrpr-tileset.json'), `${JSON.stringify(tileset, null, 2)}\n`);

const lobby = buildLobby();
const trading = buildTrading();
writeFileSync(join(mapsDir, 'lobby.tmj'), `${JSON.stringify(lobby)}\n`);
writeFileSync(join(mapsDir, 'trading.tmj'), `${JSON.stringify(trading)}\n`);

console.log('Lobby');
console.log(ascii(lobby));
console.log('\nTrading Room');
console.log(ascii(trading));
console.log(`\nTileset ${png.length} bytes · mapas listos`);
