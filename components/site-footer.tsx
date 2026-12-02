import Link from "next/link";
import { getLinks } from "@/lib/content";

export function SiteFooter() {
  const links = getLinks();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/">
              <span className="brand-mark">
                <span className="brand-jr">JR</span>
                <span className="brand-pr">PR</span>
              </span>
              <span className="brand-hub">Hub</span>
            </Link>
            <p className="footer-desc">
              Comunidad educativa de trading y finanzas personales en español, creada por Javibi (@jrpr_54). Un lugar para practicar el hábito, no para perseguir un payout.
            </p>
          </div>
          <div>
            <div className="footer-title">Secciones</div>
            <ul className="footer-links">
              <li><Link href="/">Inicio</Link></li>
              <li><Link href="/semana">Esta semana en JRPR</Link></li>
              <li><Link href="/journal">Journal de trading</Link></li>
              <li><Link href="/equipo">Mi equipo</Link></li>
              <li><Link href="/comunidad">Comunidad</Link></li>
              <li><Link href="/ranking">Ranking semanal</Link></li>
              <li><Link href="/noticias">Noticias</Link></li>
              <li><Link href="/membresia">Membresía (Próximamente)</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-title">Redes oficiales</div>
            <ul className="footer-links">
              <li><a href={links.discord.url} target="_blank" rel="noopener noreferrer">Discord</a></li>
              <li><a href={links.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {links.instagram.usuario}</a></li>
              <li><a href={links.youtube.url} target="_blank" rel="noopener noreferrer">YouTube {links.youtube.usuario}</a></li>
              <li><a href={links.tiktok.url} target="_blank" rel="noopener noreferrer">TikTok {links.tiktok.usuario}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-disclaimer">Contenido educativo, no asesoría financiera.</span>
          <span>© {year} JRPR Hub · Javibi (@jrpr_54)</span>
        </div>
      </div>
    </footer>
  );
}
