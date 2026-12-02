// Parte el markdown de los 10 volúmenes en lecciones (sin clave) y claves.
// Uso: node scripts/split-escuela.mjs /ruta/al/volumenes.md
// Vuelve a generar src/hub/school/lecciones y src/hub/school/claves.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const source = process.argv[2];
if (!source) {
  console.error('Falta la ruta del markdown con los 10 volúmenes.');
  process.exit(1);
}

const text = fs.readFileSync(source, 'utf8').replace(/\r\n/g, '\n');
const starts = [];
const re = /^# .*VOLUMEN\s+(\d+)\b.*$/gm;
let match;
while ((match = re.exec(text))) {
  starts.push({ n: Number(match[1]), index: match.index });
}
if (starts.length !== 10) {
  console.error(`Se esperaban 10 volúmenes y hay ${starts.length}.`);
  process.exit(1);
}

const lessonDir = path.join(root, 'src/hub/school/lecciones');
const keyDir = path.join(root, 'src/hub/school/claves');
const mdDir = path.join(root, 'escuela');
fs.mkdirSync(lessonDir, { recursive: true });
fs.mkdirSync(keyDir, { recursive: true });
fs.mkdirSync(mdDir, { recursive: true });

function writeModule(file, exportName, value) {
  const body = `export const ${exportName} = ${JSON.stringify(value)};\n`;
  fs.writeFileSync(file, body);
}

for (let i = 0; i < starts.length; i += 1) {
  const { n, index } = starts[i];
  const end = i + 1 < starts.length ? starts[i + 1].index : text.length;
  const slice = text.slice(index, end).trim();
  const keyAt = slice.search(/^## ⚠️ CLAVE DE RESPUESTAS.*$/m);
  if (keyAt < 0) {
    console.error(`Volumen ${n} no tiene clave.`);
    process.exit(1);
  }
  const before = slice.slice(0, keyAt).trim();
  const afterKey = slice.slice(keyAt);
  const sourceAt = afterKey.search(/^(?:## FUENTES\b|\*Fuentes consultadas|\*Fin del Volumen)/m);
  const key = (sourceAt >= 0 ? afterKey.slice(0, sourceAt) : afterKey).trim();
  const tail = sourceAt >= 0 ? afterKey.slice(sourceAt).trim() : '';
  const lesson = tail ? `${before}\n\n---\n\n${tail}` : before;
  const id = String(n).padStart(2, '0');
  fs.writeFileSync(path.join(mdDir, `volumen-${id}.md`), `${slice}\n`);
  writeModule(path.join(lessonDir, `vol${id}.js`), 'markdown', `${lesson}\n`);
  writeModule(path.join(keyDir, `vol${id}.js`), 'markdown', `${key}\n`);
  if (lesson.includes('CLAVE DE RESPUESTAS')) {
    console.error(`La lección ${n} todavía contiene la clave.`);
    process.exit(1);
  }
  console.log(`volumen ${n}: lección ${lesson.length} chars, clave ${key.length} chars`);
}
