import type { Metadata } from "next";
import Link from "next/link";
import { getLinks } from "@/lib/content";

export const metadata: Metadata = { title: "Membresía (Próximamente)" };

export default function MembresiaPage() {
  const links = getLinks();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-gold">Próximamente</span>
          <h1>Membresía <span className="brand-jr">JR</span><span className="brand-pr">PR</span></h1>
          <p className="lead">
            Hoy no hay membresía a la venta, ni precios definidos, ni botones de pago. Preferimos ser directos: primero construimos comunidad y educación útil. Cualquier espacio adicional solo existirá cuando tenga estructura real y valor claro.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ marginBottom: 28 }}>
            <article className="card">
              <span className="badge badge-green">Enfoque educativo</span>
              <h2>Qué SÍ buscaríamos ofrecer</h2>
              <p>Si en el futuro abrimos una membresía, estará enfocada en formación y acompañamiento de proceso:</p>
              <ul className="honest-list">
                <li><span className="check-yes" aria-hidden="true">✓</span><span>Rutas de estudio sobre fundamentos de mercados, manejo de riesgo y finanzas personales.</span></li>
                <li><span className="check-yes" aria-hidden="true">✓</span><span>Sesiones de revisión de procesos, bitácoras y disciplina.</span></li>
                <li><span className="check-yes" aria-hidden="true">✓</span><span>Espacios más cercanos de preguntas y respuestas con la comunidad.</span></li>
                <li><span className="check-yes" aria-hidden="true">✓</span><span>Herramientas para fortalecer tu criterio propio, no para copiar operaciones.</span></li>
              </ul>
            </article>
            <article className="card">
              <span className="badge badge-red">Compromiso JRPR</span>
              <h2>Qué NO será nunca</h2>
              <p>Hay líneas que JRPR no cruza:</p>
              <ul className="honest-list">
                <li><span className="check-no" aria-hidden="true">✕</span><span><strong>Cero señales de compra o venta.</strong> No enviaremos alertas para copiar operaciones.</span></li>
                <li><span className="check-no" aria-hidden="true">✕</span><span><strong>Cero promesas de ganancia.</strong> Nadie puede garantizar rendimientos.</span></li>
                <li><span className="check-no" aria-hidden="true">✕</span><span><strong>No es asesoría financiera personalizada.</strong> Cada persona responde por sus decisiones y su capital.</span></li>
                <li><span className="check-no" aria-hidden="true">✕</span><span><strong>Sin presión ni urgencia falsa.</strong> Si existe algo concreto, se anuncia con todos los detalles.</span></li>
              </ul>
            </article>
          </div>
          <div className="cta-box">
            <span className="badge badge-info">Estado actual: en evaluación</span>
            <h2>Mientras tanto, estudia con la comunidad</h2>
            <p>
              Puedes entrar al Discord, seguir el calendario, usar el journal y ver el contenido diario en YouTube, Instagram y TikTok. Cuando haya novedades, Javibi lo dirá primero en Discord.
            </p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <a className="btn btn-discord" href={links.discord.url} target="_blank" rel="noopener noreferrer">Unirme al Discord de JRPR</a>
              <Link className="btn btn-secondary" href="/journal">Usar el Journal</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
