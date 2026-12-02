import type { Direction, ResultKind } from "@/lib/types";

export interface PnlMetrics {
  valid: boolean;
  pnl: number;
  returnPct: number;
}

/**
 * Misma fórmula del journal anterior (localStorage):
 * Long: (salida - entrada) × cantidad − comisiones
 * Short: (entrada - salida) × cantidad − comisiones
 * El retorno % es del precio y no resta comisiones.
 */
export function computePnl(
  direction: Direction,
  entry: number,
  exit: number,
  quantity: number,
  fees: number,
): PnlMetrics {
  const e = Number(entry);
  const x = Number(exit);
  const q = Number(quantity);
  const f = Number(fees) || 0;

  if (!Number.isFinite(e) || !Number.isFinite(x) || !Number.isFinite(q) || !Number.isFinite(f)) {
    return { valid: false, pnl: 0, returnPct: 0 };
  }
  if (e <= 0 || x <= 0 || q <= 0 || f < 0) {
    return { valid: false, pnl: 0, returnPct: 0 };
  }

  const gross = direction === "short" ? (e - x) * q : (x - e) * q;
  const pnl = Math.round((gross - f) * 100) / 100;
  const priceMove = direction === "short" ? (e - x) / e : (x - e) / e;
  const returnPct = Math.round(priceMove * 100 * 100) / 100;
  return { valid: true, pnl, returnPct };
}

export function resultOf(pnl: number): ResultKind {
  if (pnl > 0) return "win";
  if (pnl < 0) return "loss";
  return "flat";
}

export function formatMoney(amount: number): string {
  const num = Number(amount) || 0;
  const abs = Math.abs(num).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (num > 0) return "+$" + abs;
  if (num < 0) return "-$" + abs;
  return "$0.00";
}

export function formatPct(value: number): string {
  const num = Number(value) || 0;
  const sign = num > 0 ? "+" : "";
  return sign + num.toFixed(2) + "%";
}
