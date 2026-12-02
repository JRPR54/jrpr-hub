import { formatMoney } from "@/lib/pnl";
import type { Rating, Trade } from "@/lib/types";

export interface JournalStats {
  total: number;
  wins: number;
  losses: number;
  breakeven: number;
  totalPnl: number;
  winRate: number | null;
  worstLeak: { label: string; pnl: number; count: number } | null;
  byEmotion: { name: string; count: number; pnl: number }[];
  byRating: Record<Rating, { count: number; pnl: number }>;
}

export function journalStats(trades: Trade[]): JournalStats {
  const byRating: JournalStats["byRating"] = {
    A: { count: 0, pnl: 0 },
    B: { count: 0, pnl: 0 },
    C: { count: 0, pnl: 0 },
  };
  const emotionMap = new Map<string, { count: number; pnl: number }>();
  let wins = 0;
  let losses = 0;
  let breakeven = 0;
  let totalPnl = 0;

  for (const trade of trades) {
    const pnl = Number(trade.pnl) || 0;
    totalPnl += pnl;
    if (pnl > 0) wins += 1;
    else if (pnl < 0) losses += 1;
    else breakeven += 1;

    const emo = trade.emotion || "Sin especificar";
    const bucket = emotionMap.get(emo) ?? { count: 0, pnl: 0 };
    bucket.count += 1;
    bucket.pnl += pnl;
    emotionMap.set(emo, bucket);

    if (byRating[trade.rating]) {
      byRating[trade.rating].count += 1;
      byRating[trade.rating].pnl += pnl;
    }
  }

  totalPnl = Math.round(totalPnl * 100) / 100;
  const total = trades.length;
  const winRate = total > 0 ? Math.round((wins / total) * 1000) / 10 : null;

  let worstLeak: JournalStats["worstLeak"] = null;
  for (const [name, bucket] of emotionMap) {
    const pnl = Math.round(bucket.pnl * 100) / 100;
    if (pnl < 0 && (!worstLeak || pnl < worstLeak.pnl)) {
      worstLeak = { label: name, pnl, count: bucket.count };
    }
  }
  if (!worstLeak && byRating.C.pnl < 0) {
    worstLeak = {
      label: "Ejecución Rating C",
      pnl: Math.round(byRating.C.pnl * 100) / 100,
      count: byRating.C.count,
    };
  }

  const byEmotion = [...emotionMap.entries()]
    .map(([name, bucket]) => ({
      name,
      count: bucket.count,
      pnl: Math.round(bucket.pnl * 100) / 100,
    }))
    .sort((a, b) => a.pnl - b.pnl);

  return { total, wins, losses, breakeven, totalPnl, winRate, worstLeak, byEmotion, byRating };
}

export function leakSummary(stats: JournalStats): string {
  if (!stats.worstLeak) return "";
  return `${formatMoney(stats.worstLeak.pnl)} (${stats.worstLeak.count} ${
    stats.worstLeak.count === 1 ? "trade" : "trades"
  })`;
}
