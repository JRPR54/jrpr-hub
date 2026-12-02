import { isCharacterId } from "@/lib/characters";
import { EMOTIONS, LESSON_MIN } from "@/lib/catalog";
import { isIsoDate, prToday } from "@/lib/dates";
import { computePnl } from "@/lib/pnl";
import type { Direction, Rating, ReportReason, TradeInput } from "@/lib/types";

const TICKER = /^[A-Za-z0-9./-]{1,16}$/;
const USERNAME = /^[a-z0-9_]{3,20}$/;

export function normalizeUsername(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, "");
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function validateSignup(input: {
  email: string;
  password: string;
  username: string;
  displayName: string;
  characterId: string;
  bio: string;
}): { ok: true; value: typeof input } | { ok: false; error: string } {
  const email = normalizeEmail(input.email);
  const username = normalizeUsername(input.username);
  const displayName = input.displayName.trim().replace(/\s+/g, " ");
  const bio = input.bio.trim();
  const characterId = input.characterId;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return { ok: false, error: "Escribe un correo válido." };
  }
  if (input.password.length < 8 || input.password.length > 72) {
    return { ok: false, error: "La contraseña necesita entre 8 y 72 caracteres." };
  }
  if (!USERNAME.test(username)) {
    return {
      ok: false,
      error: "El usuario va en minúsculas, de 3 a 20 caracteres, con números o guion bajo.",
    };
  }
  if (displayName.length < 2 || displayName.length > 40) {
    return { ok: false, error: "El nombre visible va de 2 a 40 caracteres." };
  }
  if (!isCharacterId(characterId)) {
    return { ok: false, error: "Elige un personaje." };
  }
  if (bio.length > 280) {
    return { ok: false, error: "La bio puede tener hasta 280 caracteres." };
  }
  return {
    ok: true,
    value: { email, password: input.password, username, displayName, characterId, bio },
  };
}

export function validateProfileEdit(input: {
  displayName: string;
  bio: string;
  characterId: string;
}): { ok: true; value: typeof input } | { ok: false; error: string } {
  const displayName = input.displayName.trim().replace(/\s+/g, " ");
  const bio = input.bio.trim();
  if (displayName.length < 2 || displayName.length > 40) {
    return { ok: false, error: "El nombre visible va de 2 a 40 caracteres." };
  }
  if (!isCharacterId(input.characterId)) {
    return { ok: false, error: "Elige un personaje." };
  }
  if (bio.length > 280) {
    return { ok: false, error: "La bio puede tener hasta 280 caracteres." };
  }
  return { ok: true, value: { displayName, bio, characterId: input.characterId } };
}

export function validateTrade(
  input: TradeInput,
): { ok: true; value: TradeInput & { pnl: number; returnPct: number } } | { ok: false; error: string } {
  const ticker = input.ticker.trim().toUpperCase();
  const direction = input.direction;
  const emotion = input.emotion.trim();
  const rating = input.rating;
  const notes = input.notes.trim();
  const lesson = input.lesson.trim();
  const tradedOn = input.tradedOn;

  if (!TICKER.test(ticker)) {
    return { ok: false, error: "Escribe un ticker de hasta 16 letras o números." };
  }
  if (direction !== "long" && direction !== "short") {
    return { ok: false, error: "La dirección tiene que ser long o short." };
  }
  if (!isIsoDate(tradedOn) || tradedOn > prToday()) {
    return { ok: false, error: "La fecha no puede estar en el futuro." };
  }
  if (!(EMOTIONS as readonly string[]).includes(emotion)) {
    return { ok: false, error: "Elige una emoción de la lista." };
  }
  if (rating !== "A" && rating !== "B" && rating !== "C") {
    return { ok: false, error: "El rating es A, B o C." };
  }
  if (notes.length > 2000) {
    return { ok: false, error: "Las notas pueden tener hasta 2000 caracteres." };
  }
  if (lesson.length > 1000) {
    return { ok: false, error: "La lección puede tener hasta 1000 caracteres." };
  }
  const metrics = computePnl(direction, input.entry, input.exit, input.quantity, input.fees || 0);
  if (!metrics.valid) {
    return { ok: false, error: "Revisa entrada, salida y cantidad. Tienen que ser mayores que cero." };
  }
  return {
    ok: true,
    value: {
      ticker,
      direction: direction as Direction,
      entry: Number(input.entry),
      exit: Number(input.exit),
      quantity: Number(input.quantity),
      fees: Number(input.fees) || 0,
      emotion,
      rating: rating as Rating,
      notes,
      lesson,
      tradedOn,
      isExample: Boolean(input.isExample),
      legacyId: input.legacyId ?? null,
      pnl: metrics.pnl,
      returnPct: metrics.returnPct,
    },
  };
}

export function validateCaption(caption: string): { ok: true; value: string } | { ok: false; error: string } {
  const value = caption.trim().replace(/\s+/g, " ");
  if (value.length < 8 || value.length > 280) {
    return { ok: false, error: "Cuéntalo en una frase de 8 a 280 caracteres. Sin montos." };
  }
  return { ok: true, value };
}

export function validateComment(body: string): { ok: true; value: string } | { ok: false; error: string } {
  const value = body.trim();
  if (value.length < 1 || value.length > 500) {
    return { ok: false, error: "El comentario puede tener hasta 500 caracteres." };
  }
  return { ok: true, value };
}

export function validateReport(input: {
  reason: string;
  note: string;
}): { ok: true; value: { reason: ReportReason; note: string } } | { ok: false; error: string } {
  const reasons: ReportReason[] = ["spam", "no_educativo", "acoso", "otro"];
  if (!reasons.includes(input.reason as ReportReason)) {
    return { ok: false, error: "Elige un motivo para el reporte." };
  }
  const note = input.note.trim();
  if (note.length > 300) {
    return { ok: false, error: "La nota del reporte puede tener hasta 300 caracteres." };
  }
  return { ok: true, value: { reason: input.reason as ReportReason, note } };
}

export function lessonCounts(lesson: string, pnl: number): boolean {
  return pnl < 0 && lesson.trim().length >= LESSON_MIN;
}
