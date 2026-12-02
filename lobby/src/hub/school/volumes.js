import { markdown as v1 } from './lecciones/vol01.js';
import { markdown as v2 } from './lecciones/vol02.js';
import { markdown as v3 } from './lecciones/vol03.js';
import { markdown as v4 } from './lecciones/vol04.js';
import { markdown as v5 } from './lecciones/vol05.js';
import { markdown as v6 } from './lecciones/vol06.js';
import { markdown as v7 } from './lecciones/vol07.js';
import { markdown as v8 } from './lecciones/vol08.js';
import { markdown as v9 } from './lecciones/vol09.js';
import { markdown as v10 } from './lecciones/vol10.js';
import { parseVolumen } from './parse.js';

const RAW = { 1: v1, 2: v2, 3: v3, 4: v4, 5: v5, 6: v6, 7: v7, 8: v8, 9: v9, 10: v10 };

export const VOLUMES = Object.fromEntries(
  Object.entries(RAW).map(([n, markdown]) => [n, parseVolumen(markdown)]),
);

export function volumeCount() {
  return 10;
}
