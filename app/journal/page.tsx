import type { Metadata } from "next";
import Link from "next/link";
import { JournalPanel } from "@/components/journal-panel";
import { getSession, listMyJournal } from "@/lib/data";

export const metadata: Metadata = { title: "Journal" };

export default async function JournalPage() {
  const user = await getSession();
  const trades = user ? await listMyJournal() : [];
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Registro y disciplina</span>
          <h1>Journal de trading</h1>
          <p className="lead">
            Mide tu proceso, no solo el último resultado. El P&L en dólares se queda aquí. Si publicas un trade, la comunidad ve la dirección, el rating y si fue a favor o en contra, sin el monto.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {user ? (
            <>
              <div className="notice-banner is-privacy" style={{ marginBottom: 16 }}>
                <div>
                  <strong>Privado por defecto.</strong> Este journal es de tu cuenta. Otras personas no lo ven hasta que tú pulsas Compartir proceso.
                </div>
              </div>
              <JournalPanel trades={trades} />
            </>
          ) : (
            <div className="empty-state">
              <h3>Tu journal vive en tu cuenta</h3>
              <p>Entra o crea tu personaje. Si ya anotabas trades en este navegador, al entrar podrás importarlos una vez.</p>
              <div className="hero-actions" style={{ justifyContent: "center" }}>
                <Link className="btn btn-gold" href="/entrar">Entrar</Link>
                <Link className="btn btn-secondary" href="/registro">Crear personaje</Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
