"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CharacterAvatar } from "@/components/character-avatar";
import { levelFromXp } from "@/lib/game";
import type { SessionUser } from "@/lib/types";
import { signOutAction } from "@/lib/actions";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/semana", label: "Esta semana" },
  { href: "/journal", label: "Journal" },
  { href: "/equipo", label: "Equipo" },
  { href: "/comunidad", label: "Comunidad" },
  { href: "/ranking", label: "Ranking" },
  { href: "/noticias", label: "Noticias" },
  { href: "/membresia", label: "Membresía" },
];

const BOTTOM = [
  { href: "/", label: "Inicio" },
  { href: "/semana", label: "Semana" },
  { href: "/journal", label: "Journal" },
  { href: "/comunidad", label: "Feed" },
  { href: "/ranking", label: "Ranking" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader({ user }: { user: SessionUser | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const level = user ? levelFromXp(user.xp) : 1;

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="JRPR Hub Inicio" onClick={() => setOpen(false)}>
            <span className="brand-mark">
              <span className="brand-jr">JR</span>
              <span className="brand-pr">PR</span>
            </span>
            <span className="brand-hub">Hub</span>
          </Link>

          <div className="header-actions">
            {user ? (
              <Link className="whoami" href="/perfil" onClick={() => setOpen(false)}>
                <CharacterAvatar id={user.characterId} size={36} title={user.displayName} />
                <span className="whoami-text">
                  <strong>{user.displayName}</strong>
                  <span>Nv {level} · {user.streakDays} días</span>
                </span>
              </Link>
            ) : (
              <Link className="btn btn-gold btn-sm header-login" href="/entrar">
                Entrar
              </Link>
            )}
            <button
              className="nav-toggle"
              type="button"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>

          <nav className={open ? "site-nav is-open" : "site-nav"} id="site-nav" aria-label="Navegación principal">
            <ul className="nav-list">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    className={isActive(pathname, link.href) ? "nav-link is-active" : "nav-link"}
                    href={link.href}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {user ? (
                <li>
                  <button
                    className="nav-link nav-button"
                    type="button"
                    onClick={() => {
                      void signOutAction().then(() => {
                        window.location.href = "/";
                      });
                    }}
                  >
                    Salir
                  </button>
                </li>
              ) : (
                <li>
                  <Link className="nav-link" href="/registro" onClick={() => setOpen(false)}>
                    Crear personaje
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>

      <nav className="bottom-nav" aria-label="Atajos">
        {BOTTOM.map((link) => (
          <Link key={link.href} href={link.href} className={isActive(pathname, link.href) ? "is-active" : undefined}>
            {link.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
