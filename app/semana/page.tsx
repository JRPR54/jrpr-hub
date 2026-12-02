import type { Metadata } from "next";
import Link from "next/link";
import { WeekBoard } from "@/components/week-board";
import { getLinks, getWeekFile } from "@/lib/content";

export const metadata: Metadata = { title: "Esta semana en JRPR" };

export default function SemanaPage() {
  const week = getWeekFile();
  const links = getLinks();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Calendario semanal</span>
          <h1>Esta semana en <span className="brand-jr">JR</span><span className="brand-pr">PR</span></h1>
          <p className="lead">
            Agenda educativa de la comunidad: transmisiones, videos, cápsulas de finanzas personales y espacios de revisión. Se actualiza editando <code>data/semana.json</code>.
          </p>
          <div className="week-meta">
            <span className="badge badge-gold">{week.semana}</span>
            <span className="badge badge-neutral">{week.zonaHoraria}</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {week.esEjemplo || week.nota ? (
            <div className="notice-banner is-example" style={{ marginBottom: 20 }}>
              <div>
                <strong>{week.esEjemplo ? "Calendario de ejemplo. " : ""}</strong>
                {week.nota}
              </div>
            </div>
          ) : null}
          <div className="toolbar">
            <p className="fine-print" style={{ margin: 0 }}>Filtra por plataforma. Nada de esto es una señal de entrada.</p>
            <a className="btn btn-secondary btn-sm" href={links.discord.url} target="_blank" rel="noopener noreferrer">
              Ver avisos en Discord ↗
            </a>
          </div>
          <WeekBoard events={week.eventos} />
          <p className="fine-print">¿Quieres practicar lo que viste? <Link href="/journal">Anótalo en el journal</Link>.</p>
        </div>
      </section>
    </>
  );
}
