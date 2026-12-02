import type { Metadata } from "next";
import Link from "next/link";
import { CharacterAvatar } from "@/components/character-avatar";
import { getRanking } from "@/lib/data";
import { RANKING, maxRankingScore } from "@/lib/game";

export const metadata: Metadata = { title: "Ranking semanal" };

export default async function RankingPage() {
  const { week, rows } = await getRanking();
  const top = maxRankingScore();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Consistencia, no tamaño</span>
          <h1>Ranking de la semana</h1>
          <p className="lead">
            {week.label}, hora de Puerto Rico. Sube quien sostiene el hábito. Un trade grande no vale más que uno pequeño: el dólar no entra en la fórmula. Esto no es una tabla de fondeo ni un reto de profit.
          </p>
          <div className="week-meta">
            <span className="badge badge-gold">{week.label}</span>
            <span className="badge badge-neutral">Máximo teórico {top} pts</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="notice-banner is-example" style={{ marginBottom: 18 }}>
            <div>
              Las filas con etiqueta <strong>Ejemplo</strong> son personajes ficticios. Sirven para leer la tabla. No son resultados de una persona real.
            </div>
          </div>
          {rows.length === 0 ? (
            <div className="empty-state">
              <h3>Esta semana todavía no hay trades que cuenten</h3>
              <p>Apareces cuando registras al menos un trade real dentro de la semana.</p>
              <Link className="btn btn-gold" href="/journal">Abrir el journal</Link>
            </div>
          ) : (
            <ol className="rank-list">
              {rows.map((row) => (
                <li key={row.userId} className="rank-row">
                  <div className="rank-place">{row.place}</div>
                  <CharacterAvatar id={row.characterId} size={52} />
                  <div className="rank-main">
                    <div className="rank-name">
                      <Link href={`/u/${row.username}`}>{row.displayName}</Link>
                      <span>@{row.username}</span>
                      {row.isExample ? <span className="badge badge-example">Ejemplo</span> : null}
                    </div>
                    <div className="rank-stats">
                      <span>{row.trades} trades</span>
                      <span>{row.wins} a favor</span>
                      <span>{row.losses} en contra</span>
                      <span>{row.flats} en tablas</span>
                      <span>racha {row.streakDays}</span>
                      <span>Nv {row.level}</span>
                      <span>
                        {row.winRate === null
                          ? "Win rate en formación"
                          : `Win rate ${Math.round(row.winRate * 100)}%`}
                        {row.winRateWeight === "none" ? " · todavía no suma" : row.winRateWeight === "partial" ? " · suma a la mitad" : ""}
                      </span>
                    </div>
                    <p className="fine-print">
                      Racha {row.parts.streak} · Proceso {row.parts.process} · Win rate {row.parts.winRate} · Lecciones {row.parts.lessons} · Actividad {row.parts.activity}
                    </p>
                  </div>
                  <div className="rank-score">
                    <strong>{row.score}</strong>
                    <span>pts</span>
                  </div>
                </li>
              ))}
            </ol>
          )}

          <article className="card formula-card">
            <h2>Cómo se calculan los puntos</h2>
            <p>
              La semana va de lunes a domingo, hora de Puerto Rico. Entran los trades de esa semana. En una cuenta real, los marcados como Ejemplo no cuentan. El win rate es la cantidad de trades a favor dividida entre los trades, no el dinero.
            </p>
            <ul className="honest-list">
              <li><span className="check-yes">1</span><span><strong>Racha.</strong> Días seguidos con journal, con tope de {RANKING.streakCap}, × {RANKING.streakWeight}.</span></li>
              <li><span className="check-yes">2</span><span><strong>Proceso.</strong> Porcentaje de trades con rating A o B × {RANKING.processWeight}.</span></li>
              <li><span className="check-yes">3</span><span><strong>Win rate con mínimo.</strong> Con menos de {RANKING.minTradesForWinRate} trades no suma. De {RANKING.minTradesForWinRate} a {RANKING.minTradesForFullWinRate - 1} suma la mitad (× {RANKING.winRatePartialWeight}). Desde {RANKING.minTradesForFullWinRate} suma completo (× {RANKING.winRateFullWeight}).</span></li>
              <li><span className="check-yes">4</span><span><strong>Lecciones.</strong> Trades en contra con una lección escrita, tope {RANKING.lessonCap}, × {RANKING.lessonWeight}.</span></li>
              <li><span className="check-yes">5</span><span><strong>Actividad, con tope.</strong> Cada trade suma {RANKING.activityWeight}, hasta {RANKING.activityCap} trades. Hacer de más no dispara la tabla.</span></li>
            </ul>
            <p className="fine-print">Por eso un día de muchos trades flojos puede quedar debajo de alguien con menos trades, mejor rating y racha. El P&L en dólares no se usa.</p>
          </article>
        </div>
      </section>
    </>
  );
}
