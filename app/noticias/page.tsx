import type { Metadata } from "next";
import { NewsBoard } from "@/components/news-board";
import { getNewsFile } from "@/lib/content";

export const metadata: Metadata = { title: "Noticias" };

export default function NoticiasPage() {
  const news = getNewsFile();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Contexto y fuentes verificables</span>
          <h1>Noticias y calendario informativo</h1>
          <p className="lead">
            Tarjetas por <strong>Alertas</strong>, <strong>Calendario</strong>, <strong>Mercado</strong> y <strong>JRPR</strong>, siempre con su fuente. Se editan en <code>data/noticias.json</code>.
          </p>
          <div className="week-meta">
            <span className="badge badge-neutral">{news.actualizado}</span>
            <span className="badge badge-gold">Solo informativo · Cero señales</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {news.esEjemplo || news.nota ? (
            <div className="notice-banner is-example" style={{ marginBottom: 20 }}>
              <div>
                <strong>{news.esEjemplo ? "Tarjetas de ejemplo. " : ""}</strong>
                {news.nota}
              </div>
            </div>
          ) : null}
          <NewsBoard items={news.noticias} />
        </div>
      </section>
    </>
  );
}
