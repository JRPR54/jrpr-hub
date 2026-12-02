import type { RankParts, RankRow, Trade } from "@/lib/types";

/**
 * Puntos de experiencia. Se otorgan por el hábito, no por el dinero del trade.
 * Mantén estos números iguales a la función log_trade en
 * supabase/migrations/20261202120000_init.sql
 */
export const XP = {
  journalDay: 15,
  streakDay: 10,
  lessonOnLoss: 25,
  publish: 8,
} as const;

/** XP que hace falta para pasar del nivel actual al siguiente. */
export function xpToAdvance(level: number): number {
  return 40 + (level - 1) * 20;
}

export function levelProgress(xp: number): {
  level: number;
  into: number;
  need: number;
  xp: number;
} {
  const safe = Math.max(0, Math.floor(xp));
  let level = 1;
  let remaining = safe;
  let need = xpToAdvance(level);
  while (remaining >= need && level < 50) {
    remaining -= need;
    level += 1;
    need = xpToAdvance(level);
  }
  return { level, into: remaining, need, xp: safe };
}

export function levelFromXp(xp: number): number {
  return levelProgress(xp).level;
}

/**
 * Índice semanal de consistencia.
 * No usa dólares. Un trade grande no vale más que uno pequeño.
 * El win rate solo puntúa a partir de un mínimo de trades, para no premiar
 * una racha de dos aciertos.
 */
export const RANKING = {
  minTradesForWinRate: 3,
  minTradesForFullWinRate: 5,
  streakCap: 14,
  streakWeight: 4,
  processWeight: 30,
  winRateFullWeight: 40,
  winRatePartialWeight: 20,
  lessonCap: 5,
  lessonWeight: 6,
  activityCap: 8,
  activityWeight: 2,
} as const;

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function scoreWeek(input: {
  streakDays: number;
  trades: number;
  wins: number;
  ratingAb: number;
  lessons: number;
}): {
  score: number;
  parts: RankParts;
  winRate: number | null;
  processRate: number | null;
  winRateWeight: "none" | "partial" | "full";
} {
  const trades = Math.max(0, input.trades);
  const wins = Math.max(0, Math.min(input.wins, trades));
  const ratingAb = Math.max(0, Math.min(input.ratingAb, trades));
  const lessons = Math.max(0, input.lessons);
  const streak = Math.max(0, input.streakDays);

  const streakPoints = round1(Math.min(streak, RANKING.streakCap) * RANKING.streakWeight);
  const processRate = trades > 0 ? ratingAb / trades : null;
  const processPoints = round1((processRate ?? 0) * RANKING.processWeight);
  const winRate = trades > 0 ? wins / trades : null;

  let winRateWeight: "none" | "partial" | "full" = "none";
  let winRatePoints = 0;
  if (winRate !== null && trades >= RANKING.minTradesForFullWinRate) {
    winRateWeight = "full";
    winRatePoints = round1(winRate * RANKING.winRateFullWeight);
  } else if (winRate !== null && trades >= RANKING.minTradesForWinRate) {
    winRateWeight = "partial";
    winRatePoints = round1(winRate * RANKING.winRatePartialWeight);
  }

  const lessonPoints = round1(Math.min(lessons, RANKING.lessonCap) * RANKING.lessonWeight);
  const activityPoints = round1(Math.min(trades, RANKING.activityCap) * RANKING.activityWeight);
  const parts = {
    streak: streakPoints,
    process: processPoints,
    winRate: winRatePoints,
    lessons: lessonPoints,
    activity: activityPoints,
  };
  const score = round1(
    parts.streak + parts.process + parts.winRate + parts.lessons + parts.activity,
  );
  return { score, parts, winRate, processRate, winRateWeight };
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  test: (stats: BadgeStats) => boolean;
}

export interface BadgeStats {
  realTrades: number;
  streak: number;
  lessons: number;
  ratingA: number;
  posts: number;
}

export const BADGES: BadgeDef[] = [
  {
    id: "primera-bitacora",
    name: "Primera bitácora",
    description: "Registraste tu primer trade en el journal.",
    test: (s) => s.realTrades >= 1,
  },
  {
    id: "racha-3",
    name: "Racha de 3",
    description: "Tres días seguidos con al menos un trade en el journal.",
    test: (s) => s.streak >= 3,
  },
  {
    id: "racha-7",
    name: "Semana firme",
    description: "Siete días seguidos registrando el proceso.",
    test: (s) => s.streak >= 7,
  },
  {
    id: "leccion",
    name: "Lección aprendida",
    description: "Escribiste una lección después de un trade en contra.",
    test: (s) => s.lessons >= 1,
  },
  {
    id: "proceso-a",
    name: "Proceso A",
    description: "Cinco trades con rating A: el plan se respetó.",
    test: (s) => s.ratingA >= 5,
  },
  {
    id: "comunidad",
    name: "Voz de la comunidad",
    description: "Publicaste una bitácora para que otras personas la lean.",
    test: (s) => s.posts >= 1,
  },
  {
    id: "constante",
    name: "Constante",
    description: "Diez trades reales en tu journal.",
    test: (s) => s.realTrades >= 10,
  },
  {
    id: "reflexion",
    name: "Cierra el ciclo",
    description: "Tres lecciones escritas en trades que salieron en contra.",
    test: (s) => s.lessons >= 3,
  },
];

export function badgeStatsFromTrades(
  trades: Trade[],
  streak: number,
  posts: number,
  countExampleTrades: boolean,
): BadgeStats {
  const counted = trades.filter((t) => countExampleTrades || !t.isExample);
  return {
    realTrades: counted.length,
    streak,
    lessons: counted.filter((t) => t.pnl < 0 && t.lesson.trim().length >= 10).length,
    ratingA: counted.filter((t) => t.rating === "A").length,
    posts,
  };
}

export function earnedBadgeIds(stats: BadgeStats): string[] {
  return BADGES.filter((b) => b.test(stats)).map((b) => b.id);
}

export function maxRankingScore(): number {
  return scoreWeek({
    streakDays: RANKING.streakCap,
    trades: RANKING.activityCap,
    wins: RANKING.activityCap,
    ratingAb: RANKING.activityCap,
    lessons: RANKING.lessonCap,
  }).score;
}

export function sortRankRows(
  rows: Omit<RankRow, "place">[],
): RankRow[] {
  const sorted = [...rows].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const aw = a.winRate ?? -1;
    const bw = b.winRate ?? -1;
    if (bw !== aw) return bw - aw;
    if (b.trades !== a.trades) return b.trades - a.trades;
    return a.username.localeCompare(b.username, "es");
  });
  return sorted.map((row, index) => ({ ...row, place: index + 1 }));
}
