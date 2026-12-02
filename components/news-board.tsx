"use client";

import { useMemo, useState } from "react";
import { safeHref, type NewsItem } from "@/lib/content";

const CATEGORIES = ["Todas", "Alertas", "Calendario", "Mercado", "JRPR"];

function categoryClass(name: string) {
  if (name === "Alertas") return "badge-red";
  if (name === "Calendario") return "badge-gold";
  if (name === "Mercado") return "badge-info";
  if (name === "JRPR") return "badge-green";
  return "badge-neutral";
}

export function NewsBoard({ items }: { items: NewsItem[] }) {
  const [category, setCategory] = useState("Todas");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "Todas" && item.categoria !== category) return false;
      if (!q) return true;
      return [item.titulo, item.resumen, item.categoria, item.fuenteNombre].join(" ").toLowerCase().includes(q);
    });
  }, [items, category, query]);

  return (
    <>
      <div className="toolbar">
        <div className="filter-group" aria-label="Filtrar por categoría">
          {CATEGORIES.map((cat) => {
            const count = cat === "Todas" ? items.length : items.filter((item) => item.categoria === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={cat === category ? "filter-btn is-active" : "filter-btn"}
                onClick={() => setCategory(cat)}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
        <label className="sr-only" htmlFor="news-search">Buscar noticias</label>
        <input
          id="news-search"
          className="search-input"
          type="search"
          placeholder="Buscar por título, tema o fuente…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div className="grid grid-3">
        {visible.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
            <h3>Sin coincidencias</h3>
            <p>Prueba otra categoría o borra la búsqueda.</p>
          </div>
        ) : (
          visible.map((item) => {
            const source = safeHref(item.fuenteUrl);
            return (
              <article className="card news-card" key={item.id}>
                <div className="news-meta">
                  <span className={`badge ${categoryClass(item.categoria)}`}>{item.categoria}</span>
                  <span className="news-date">{item.fecha}</span>
                </div>
                <h3>{item.titulo}</h3>
                <p>{item.resumen}</p>
                {item.ejemplo ? <span className="badge badge-example">Ejemplo</span> : null}
                <div className="news-source">
                  <span className="news-source-label">Fuente</span>
                  {source?.external ? (
                    <a className="news-source-link" href={source.href} target="_blank" rel="noopener noreferrer">
                      {item.fuenteNombre} ↗
                    </a>
                  ) : (
                    <span>{item.fuenteNombre}</span>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </>
  );
}
