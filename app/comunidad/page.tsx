import type { Metadata } from "next";
import Link from "next/link";
import { FeedPanel } from "@/components/feed-panel";
import { getSession, listFeed } from "@/lib/data";

export const metadata: Metadata = { title: "Comunidad" };

export default async function ComunidadPage() {
  const [user, posts] = await Promise.all([getSession(), listFeed()]);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Bitácoras, no señales</span>
          <h1>Comunidad</h1>
          <p className="lead">
            Cada publicación sale del journal de alguien: “me fui long en esto”, con íconos de dirección, resultado y rating. Puedes reaccionar, comentar, borrar lo tuyo o reportar lo que no sea una bitácora. Nadie está diciéndote qué comprar.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container feed-wrap">
          <aside className="card feed-side">
            <h2>Cómo se usa</h2>
            <ul className="honest-list">
              <li><span className="check-yes">✓</span><span>Comparte el proceso, no el tamaño de la cuenta.</span></li>
              <li><span className="check-yes">✓</span><span>Reacciona con fuego, disciplina, aprendizaje o respeto.</span></li>
              <li><span className="check-no">✕</span><span>No publiques “compren esto” ni un monto para impresionar.</span></li>
            </ul>
            <Link className="btn btn-gold" href={user ? "/journal" : "/registro"}>
              {user ? "Publicar desde mi journal" : "Crear personaje"}
            </Link>
          </aside>
          <FeedPanel posts={posts} user={user} />
        </div>
      </section>
    </>
  );
}
