import { EMOTIONS } from "@/lib/catalog";
import type { Direction, Rating, TradeInput } from "@/lib/types";

export interface LegacyJournalRow {
  id?: string;
  fecha?: string;
  activo?: string;
  direccion?: string;
  entrada?: number | string;
  salida?: number | string;
  cantidad?: number | string;
  comisiones?: number | string;
  emocion?: string;
  rating?: string;
  notas?: string;
  ejemplo?: boolean;
}

function num(value: number | string | undefined): number {
  const parsed = typeof value === "number" ? value : parseFloat(String(value ?? ""));
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function legacyToInput(row: LegacyJournalRow): TradeInput | null {
  const directionRaw = String(row.direccion ?? "").toLowerCase();
  const direction: Direction | null = directionRaw === "long" || directionRaw === "largo"
    ? "long"
    : directionRaw === "short" || directionRaw === "corto"
      ? "short"
      : null;
  if (!direction || !row.fecha || !row.activo) return null;
  const ratingRaw = String(row.rating ?? "A").toUpperCase();
  const rating: Rating | null = ratingRaw === "A" || ratingRaw === "B" || ratingRaw === "C" ? ratingRaw : null;
  if (!rating) return null;
  const emotion = (EMOTIONS as readonly string[]).includes(String(row.emocion))
    ? String(row.emocion)
    : "Otro";
  return {
    ticker: String(row.activo),
    direction,
    entry: num(row.entrada),
    exit: num(row.salida),
    quantity: num(row.cantidad),
    fees: num(row.comisiones) || 0,
    emotion,
    rating,
    notes: String(row.notas ?? ""),
    lesson: "",
    tradedOn: String(row.fecha).slice(0, 10),
    isExample: Boolean(row.ejemplo),
    legacyId: row.id ? String(row.id).slice(0, 80) : null,
  };
}
