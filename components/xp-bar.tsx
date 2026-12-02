import { levelProgress } from "@/lib/game";

export function XpBar({ xp, compact = false }: { xp: number; compact?: boolean }) {
  const progress = levelProgress(xp);
  const pct = Math.max(4, Math.round((progress.into / progress.need) * 100));
  return (
    <div className={compact ? "xp-block is-compact" : "xp-block"}>
      <div className="xp-meta">
        <span className="level-pill">Nivel {progress.level}</span>
        <span className="xp-count">
          {progress.into} / {progress.need} XP
        </span>
      </div>
      <div className="xp-track" role="progressbar" aria-valuenow={progress.into} aria-valuemin={0} aria-valuemax={progress.need} aria-label={`Nivel ${progress.level}`}>
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
