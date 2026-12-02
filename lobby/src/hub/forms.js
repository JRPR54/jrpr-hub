const BIASES = ['alcista', 'bajista', 'neutral'];

export function cleanPlan(input) {
  const instrument = clip(input.instrument, 24);
  const bias = BIASES.includes(input.bias) ? input.bias : '';
  const entry_idea = clip(input.entry_idea, 280);
  const stop_idea = clip(input.stop_idea, 280);
  const target_idea = clip(input.target_idea, 280);
  const reason = clip(input.reason, 400);
  const risk_r = Number(input.risk_r);
  if (!instrument || !bias || !entry_idea || !stop_idea || !target_idea || !reason) {
    return { error: 'Completa instrumento, sesgo, entrada, stop, objetivo y la razón.' };
  }
  if (!(risk_r >= 0.25) || risk_r > 5) {
    return { error: 'El riesgo en R va de 0.25 a 5. Anotarlo no da más XP.' };
  }
  return {
    error: '',
    value: { instrument, bias, entry_idea, stop_idea, target_idea, reason, risk_r },
  };
}

export function cleanManual(input) {
  const symbol = clip(input.symbol, 24).toUpperCase();
  const side = input.side === 'short' ? 'short' : input.side === 'long' ? 'long' : '';
  const qty = Number(input.qty);
  const entry_price = String(input.entry_price).trim() === '' ? Number.NaN : Number(input.entry_price);
  const exitRaw = String(input.exit_price ?? '').trim();
  const exit_price = exitRaw === '' ? null : Number(exitRaw);
  const entry_at = new Date(input.entry_at);
  const pnlRaw = String(input.pnl ?? '').trim();
  const pnl = pnlRaw === '' ? null : Number(pnlRaw);
  const resultRaw = String(input.result_r ?? '').trim();
  const result_r = resultRaw === '' ? null : Number(resultRaw);
  if (!symbol || !side) return { error: 'Falta el instrumento o la dirección.' };
  if (!(qty > 0)) return { error: 'Los contratos tienen que ser más de cero.' };
  if (!Number.isFinite(entry_price)) return { error: 'Falta el precio de entrada.' };
  if (exit_price != null && !Number.isFinite(exit_price)) return { error: 'El precio de salida no se lee.' };
  if (Number.isNaN(entry_at.getTime())) return { error: 'Falta la hora de la entrada.' };
  if (pnl != null && !Number.isFinite(pnl)) return { error: 'El resultado no se lee.' };
  if (result_r != null && !Number.isFinite(result_r)) return { error: 'El resultado en R no se lee.' };
  return {
    error: '',
    value: {
      fill_id: clip(input.fill_id, 64),
      symbol,
      side,
      qty,
      entry_price,
      exit_price,
      entry_at: entry_at.toISOString(),
      exit_at: null,
      pnl,
      fees: null,
      result_r,
      sim: Boolean(input.sim),
    },
  };
}

function clip(value, max) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}
