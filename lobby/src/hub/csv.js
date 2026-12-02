// TopstepX (pestaña Trades, no Orders) está confirmado por guías de 2026:
// Id, ContractName, EnteredAt, ExitedAt, EntryPrice, ExitPrice, Fees, PnL, Size, Type
// y a veces TradeDay, TradeDuration, Commissions.
// Lucid Trading no publica un CSV único: el miembro mapea columnas.

export const MAP_FIELDS = [
  { key: 'fill_id', label: 'ID del fill', required: false },
  { key: 'symbol', label: 'Instrumento', required: true },
  { key: 'side', label: 'Dirección', required: true },
  { key: 'qty', label: 'Contratos', required: true },
  { key: 'entry_at', label: 'Hora de entrada', required: true },
  { key: 'exit_at', label: 'Hora de salida', required: false },
  { key: 'entry_price', label: 'Precio de entrada', required: true },
  { key: 'exit_price', label: 'Precio de salida', required: false },
  { key: 'pnl', label: 'Resultado del statement', required: false },
  { key: 'fees', label: 'Comisiones', required: false },
];

const SYNONYMS = {
  fill_id: ['id', 'tradeid', 'orderid', 'fillid', 'ticket', 'executionid'],
  symbol: ['contractname', 'symbol', 'market', 'instrument', 'contract', 'product'],
  side: ['type', 'side', 'buysell', 'direction', 'action'],
  qty: ['size', 'qty', 'quantity', 'filledqty', 'contracts'],
  entry_at: ['enteredat', 'entrytime', 'opentime', 'boughttimestamp', 'entrydate'],
  exit_at: ['exitedat', 'exittime', 'closetime', 'soldtimestamp', 'exitdate'],
  entry_price: ['entryprice', 'avgentry', 'openprice', 'buyprice'],
  exit_price: ['exitprice', 'avgexit', 'closeprice', 'sellprice'],
  pnl: ['pnl', 'pl', 'netpnl', 'profit', 'profitloss'],
  fees: ['fees', 'fee', 'commissions', 'commission'],
};

const TOPSTEP = ['id', 'contractname', 'enteredat', 'exitedat', 'entryprice', 'exitprice', 'fees', 'pnl', 'size', 'type'];

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const src = String(text || '').replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i += 1) {
    const char = src[i];
    if (quoted) {
      if (char === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else quoted = false;
      } else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      row.push(cell);
      cell = '';
    } else if (char === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (char !== '\r') cell += char;
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((line) => line.some((value) => String(value).trim()));
}

export function normHeader(value) {
  return String(value || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
}

export function detectFormat(headers) {
  const set = new Set(headers.map(normHeader));
  if (TOPSTEP.every((key) => set.has(key))) return 'topstep';
  return 'desconocido';
}

export function suggestMap(headers) {
  const used = new Set();
  const mapping = {};
  for (const field of MAP_FIELDS) {
    const names = SYNONYMS[field.key] || [];
    const index = headers.findIndex((header, i) => !used.has(i) && names.includes(normHeader(header)));
    mapping[field.key] = index;
    if (index >= 0) used.add(index);
  }
  return mapping;
}

export function topstepMap(headers) {
  const find = (name) => headers.findIndex((header) => normHeader(header) === name);
  return {
    fill_id: find('id'),
    symbol: find('contractname'),
    side: find('type'),
    qty: find('size'),
    entry_at: find('enteredat'),
    exit_at: find('exitedat'),
    entry_price: find('entryprice'),
    exit_price: find('exitprice'),
    pnl: find('pnl'),
    fees: find('fees'),
  };
}

export function rowsFromTable(table, mapping, { source, sim }) {
  const headers = table[0] || [];
  const errors = [];
  const rows = [];
  for (let i = 1; i < table.length; i += 1) {
    const line = table[i];
    if (!line.some((value) => String(value).trim())) continue;
    const read = (key) => {
      const index = mapping[key];
      if (index == null || index < 0) return '';
      return line[index] ?? '';
    };
    const symbol = String(read('symbol')).trim();
    const side = parseSide(read('side'));
    const qty = parseNum(read('qty'));
    const entryAt = parseStamp(read('entry_at'));
    const entryPrice = parseNum(read('entry_price'));
    const missing = [];
    if (!symbol) missing.push('instrumento');
    if (!side) missing.push('dirección');
    if (!(qty > 0)) missing.push('contratos');
    if (!entryAt) missing.push('hora de entrada');
    if (entryPrice == null) missing.push('precio de entrada');
    if (missing.length) {
      errors.push({ line: i + 1, missing });
      continue;
    }
    const fillRaw = String(read('fill_id')).trim();
    const fillId = fillRaw || marcaFila([source, symbol, side, entryAt, entryPrice, qty]);
    rows.push({
      fill_id: fillId,
      fill_generated: !fillRaw,
      symbol,
      side,
      qty,
      entry_at: entryAt,
      exit_at: parseStamp(read('exit_at')),
      entry_price: entryPrice,
      exit_price: parseNum(read('exit_price')),
      pnl: parseNum(read('pnl')),
      fees: parseNum(read('fees')),
      result_r: null,
      tier: 'importado',
      source,
      sim: Boolean(sim),
    });
  }
  return { headers, rows, errors, ok: errors.length === 0 && rows.length > 0 };
}

export function parseSide(value) {
  const text = normHeader(value);
  if (['long', 'buy', 'compra', 'alcista', 'b'].includes(text)) return 'long';
  if (['short', 'sell', 'venta', 'bajista', 's'].includes(text)) return 'short';
  return null;
}

export function parseNum(value) {
  if (value == null || String(value).trim() === '') return null;
  let text = String(value).trim().replace(/[$\s]/g, '');
  if (text.startsWith('(') && text.endsWith(')')) text = `-${text.slice(1, -1)}`;
  if (text.includes(',') && text.includes('.')) text = text.replace(/,/g, '');
  else if (text.includes(',') && !text.includes('.')) text = text.replace(',', '.');
  const num = Number(text);
  return Number.isFinite(num) ? num : null;
}

export function parseStamp(value) {
  const raw = String(value || '').trim();
  if (!raw || raw === '-' || raw.toLowerCase() === 'null') return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) {
    const time = Date.parse(raw);
    return Number.isFinite(time) ? new Date(time).toISOString() : null;
  }
  const match = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*([+-]\d{2}:?\d{2}|Z))?$/);
  if (match) {
    const [, month, day, year, hour, minute, second, zoneRaw] = match;
    let zone = 'Z';
    if (zoneRaw && zoneRaw !== 'Z') {
      zone = zoneRaw.includes(':') ? zoneRaw : zoneRaw.replace(/([+-]\d{2})(\d{2})/, '$1:$2');
    }
    const iso = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${hour.padStart(2, '0')}:${minute}:${(second || '00').padStart(2, '0')}${zone}`;
    const time = Date.parse(iso);
    return Number.isFinite(time) ? new Date(time).toISOString() : null;
  }
  const time = Date.parse(raw);
  return Number.isFinite(time) ? new Date(time).toISOString() : null;
}

export function marcaFila(parts) {
  let hash = 2166136261;
  const text = parts.join('|');
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fila-${(hash >>> 0).toString(16)}`;
}

export function readImport(text, { source, sim, mapping }) {
  const table = parseCsv(text);
  if (table.length < 2) return { ok: false, error: 'El archivo no tiene filas.', rows: [], errors: [], format: 'desconocido', headers: table[0] || [] };
  const headers = table[0];
  const format = detectFormat(headers);
  const map = mapping || (format === 'topstep' ? topstepMap(headers) : null);
  if (!map) {
    return { ok: false, error: 'Hay que mapear las columnas antes de importar.', rows: [], errors: [], format, headers };
  }
  const parsed = rowsFromTable(table, map, { source, sim });
  if (!parsed.rows.length && parsed.errors.length) {
    return { ok: false, error: 'Ninguna fila se pudo leer. Revisa el mapeo.', ...parsed, format };
  }
  if (parsed.errors.length) {
    return {
      ok: false,
      error: 'Hay filas que no se leen. No importé ninguna: un archivo entra completo o no entra.',
      ...parsed,
      format,
    };
  }
  return { ok: true, error: '', ...parsed, format };
}
