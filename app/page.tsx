import Link from "next/link";
import { CharacterAvatar } from "@/components/character-avatar";
import { XpBar } from "@/components/xp-bar";
import { getLinks } from "@/lib/content";
import { getSession } from "@/lib/data";
import { characterById } from "@/lib/characters";

export default async function HomePage() {
  const links = getLinks();
  const user = await getSession();
  const character = user ? characterById(user.characterId) : null;

  return (
    <>
      <section className="home-hero">
        <div className="container hero-grid">
          <div>
            <span className="section-eyebrow">Comunidad educativa en español · Por Javibi (@jrpr_54)</span>
            <h1 className="hero-brand-title">
              Bienvenido a <span className="brand-jr">JR</span><span className="brand-pr">PR</span> Hub
            </h1>
            <p className="lead">
              La casa de <strong>JRPR</strong>: educación diaria sobre mercados y finanzas personales, con el alma de un juego de hábitos. Creas tu personaje, registras tu proceso y subes de nivel por la constancia. <strong>No es una prop firm</strong> ni un reto de cuenta fondeada: aquí no hay meta de profit, ni payout, ni presión por el dólar.
            </p>
            <div className="hero-actions">
              <a className="btn btn-discord" href={links.discord.url} target="_blank" rel="noopener noreferrer">
                Únete a la comunidad en Discord
              </a>
              <Link className="btn btn-secondary" href="/semana">Ver agenda de la semana</Link>
              <Link className="btn btn-ghost" href={user ? "/journal" : "/registro"}>
                {user ? "Abrir mi Journal" : "Crear mi personaje"}
              </Link>
            </div>
            {links.discord.pendienteConfigurar ? (
              <p className="fine-print">El enlace permanente de Discord se configura en <code>data/links.json</code>.</p>
            ) : null}
          </div>

          {user && character ? (
            <aside className="hero-card" aria-label="Tu progreso">
              <div className="hero-card-title">Tu práctica de hoy</div>
              <div className="hero-progress">
                <CharacterAvatar id={user.characterId} size={72} title={character.name} />
                <div>
                  <strong>{user.displayName}</strong>
                  <p>{character.name} · racha de {user.streakDays} {user.streakDays === 1 ? "día" : "días"}</p>
                </div>
              </div>
              <XpBar xp={user.xp} />
              <p className="fine-print">El XP sale de anotar el día, cuidar la racha y escribir la lección cuando un trade sale en contra. El dinero del trade no sube el nivel.</p>
              <Link className="btn btn-gold" href="/journal">Registrar el día</Link>
            </aside>
          ) : (
            <aside className="hero-card" aria-label="Principios de JRPR">
              <div className="hero-card-title">Cómo trabajamos en JRPR</div>
              <ul className="principles-list">
                <li><span className="principle-dot" aria-hidden="true" /><span><strong>Educación diaria real:</strong> contexto de mercados y bases de finanzas personales, claro y en español.</span></li>
                <li><span className="principle-dot" aria-hidden="true" /><span><strong>Criterio propio primero:</strong> aprendes a analizar y decidir, sin copiar a nadie.</span></li>
                <li><span className="principle-dot is-red" aria-hidden="true" /><span><strong>Manejo de riesgo innegociable:</strong> proteger el capital y medir tus hábitos vale más que una operación aislada.</span></li>
                <li><span className="principle-dot is-red" aria-hidden="true" /><span><strong>Cero humo:</strong> sin señales, sin promesas de ganancia y sin números inventados.</span></li>
              </ul>
            </aside>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="que-es-jrpr">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Qué es JRPR</span>
            <h2 id="que-es-jrpr">Cuatro pilares para estudiar mercados con cabeza fría</h2>
            <p className="lead">
              JRPR nace del trabajo diario de Javibi (<a href={links.instagram.url} target="_blank" rel="noopener noreferrer">@jrpr_54</a>) para acompañar a personas de habla hispana que quieren entender los mercados y ordenar sus finanzas con método.
            </p>
          </div>
          <div className="grid grid-4">
            <article className="card">
              <h3>Educación diaria de mercados</h3>
              <p>Lectura de contexto económico, estructura y conceptos clave, paso a paso y sin jerga de más.</p>
            </article>
            <article className="card">
              <h3>Finanzas personales</h3>
              <p>Antes del gráfico importa el orden: presupuesto, ahorro, fondo de emergencia y metas realistas.</p>
            </article>
            <article className="card">
              <h3>Criterio propio</h3>
              <p>Aquí no se copian alertas. El objetivo es que armes tu propio proceso de análisis y revisión.</p>
            </article>
            <article className="card">
              <h3>Manejo de riesgo</h3>
              <p>Tamaño de posición, journal honesto y foco en las fugas emocionales, no en el último dólar.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="explora-hub">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Herramientas del Hub</span>
            <h2 id="explora-hub">Todo JRPR en un solo lugar</h2>
          </div>
          <div className="grid grid-3">
            <Link className="card card-interactive" href="/semana">
              <span className="badge badge-gold">Calendario</span>
              <h3>Esta semana en JRPR</h3>
              <p>Horarios, lives, videos y cápsulas. Se editan en un solo archivo.</p>
            </Link>
            <Link className="card card-interactive" href="/journal">
              <span className="badge badge-green">Privado</span>
              <h3>Journal de trading</h3>
              <p>Ticker, long o short, entrada, salida, P&L y la emoción. Solo lo ves tú, hasta que decidas publicarlo.</p>
            </Link>
            <Link className="card card-interactive" href="/equipo">
              <span className="badge badge-gold">Privado</span>
              <h3>Mi equipo</h3>
              <p>Guiones, voz, edición y publicación. Tus llaves se quedan cifradas y nada sale sin tu aprobación.</p>
            </Link>
            <Link className="card card-interactive" href="/comunidad">
              <span className="badge badge-info">Feed</span>
              <h3>Comunidad</h3>
              <p>Comparte el proceso con íconos. Las demás personas reaccionan y comentan. Sin montos en dólares.</p>
            </Link>
            <Link className="card card-interactive" href="/ranking">
              <span className="badge badge-gold">Hábitos</span>
              <h3>Ranking semanal</h3>
              <p>Arriba quien es constante, no quien arriesga más. La fórmula está explicada en la página.</p>
            </Link>
            <Link className="card card-interactive" href="/noticias">
              <span className="badge badge-info">Con fuentes</span>
              <h3>Noticias</h3>
              <p>Alertas, Calendario, Mercado y JRPR, siempre con el enlace de la fuente.</p>
            </Link>
            <Link className="card card-interactive" href="/membresia">
              <span className="badge badge-neutral">Próximamente</span>
              <h3>Membresía</h3>
              <p>Qué estamos pensando, con transparencia y sin pagos ni promesas vacías.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="redes-oficiales">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Canales oficiales</span>
            <h2 id="redes-oficiales">Sigue a Javibi y a la comunidad JRPR</h2>
            <p className="lead">Estos son los enlaces oficiales. Verifica siempre el usuario para evitar cuentas falsas.</p>
          </div>
          <div className="grid grid-2">
            <a className="social-card" href={links.discord.url} target="_blank" rel="noopener noreferrer">
              <div className="social-left"><div><div className="social-name">Discord de JRPR</div><div className="social-handle">Comunidad, debate y sesiones educativas</div></div></div>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="social-card" href={links.instagram.url} target="_blank" rel="noopener noreferrer">
              <div className="social-left"><div><div className="social-name">Instagram</div><div className="social-handle">{links.instagram.usuario}</div></div></div>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="social-card" href={links.youtube.url} target="_blank" rel="noopener noreferrer">
              <div className="social-left"><div><div className="social-name">YouTube</div><div className="social-handle">{links.youtube.usuario}</div></div></div>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="social-card" href={links.tiktok.url} target="_blank" rel="noopener noreferrer">
              <div className="social-left"><div><div className="social-name">TikTok</div><div className="social-handle">{links.tiktok.usuario}</div></div></div>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
