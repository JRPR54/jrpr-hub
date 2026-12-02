import type { Metadata } from "next";
import Link from "next/link";
import { TeamPanel } from "@/components/team-panel";
import { getCatalog } from "@/lib/connectors";
import { getSession } from "@/lib/data";
import { getMyTeam } from "@/lib/data/team";
import { agentsEnabled } from "@/lib/data/vault-demo";

export const metadata: Metadata = { title: "Mi equipo" };

export default async function EquipoPage() {
  const user = await getSession();
  if (!user) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>Mi equipo</h1>
            <p>Entra a tu cuenta para armar tu equipo. Es privado: nadie más ve tus conectores ni tus llaves.</p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <Link className="btn btn-gold" href="/entrar">Entrar</Link>
              <Link className="btn btn-secondary" href="/registro">Crear personaje</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const team = await getMyTeam();
  if (!team) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>Mi equipo</h1>
            <p>No pudimos abrir tu equipo. Si ya conectaste Supabase, revisa que la migración de Vault se haya corrido.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Privado · solo tu cuenta</span>
          <h1>Mi equipo</h1>
          <p className="lead">
            Eliges quién escribe, quién pone la voz, quién edita y quién publicaría. Cada conector es tuyo. Una publicación no sale hasta que la apruebes tú, en un paso aparte. Contenido educativo, no asesoría financiera.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <TeamPanel catalog={getCatalog()} team={team} agentsOn={agentsEnabled()} />
        </div>
      </section>
    </>
  );
}
