"use client";

import { useMemo, useState } from "react";
import { safeHref, type WeekEvent } from "@/lib/content";

function platformClass(name: string) {
  const value = name.toLowerCase();
  if (value.includes("discord")) return "badge-info";
  if (value.includes("youtube")) return "badge-red";
  if (value.includes("instagram")) return "badge-gold";
  if (value.includes("tiktok")) return "badge-green";
  return "badge-neutral";
}

export function WeekBoard({ events }: { events: WeekEvent[] }) {
  const platforms = useMemo(() => {
    const names = ["Todas"];
    for (const event of events) {
      if (event.plataforma && !names.includes(event.plataforma)) names.push(event.plataforma);
    }
    return names;
  }, [events]);
  const [active, setActive] = useState("Todas");
  const visible = active === "Todas" ? events : events.filter((event) => event.plataforma === active);

  return (
    <>
      <div className="filter-group" aria-label="Filtrar por plataforma" style={{ marginBottom: 18 }}>
        {platforms.map((platform) => (
          <button
            key={platform}
            type="button"
            className={platform === active ? "filter-btn is-active" : "filter-btn"}
            onClick={() => setActive(platform)}
          >
            {platform}
          </button>
        ))}
      </div>
      <div className="grid grid-3">
        {visible.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
            <h3>No hay sesiones en esta categoría</h3>
            <p>Prueba otra plataforma o mira el calendario completo.</p>
          </div>
        ) : (
          visible.map((event) => {
            const href = safeHref(event.url || "");
            return (
              <article className="card schedule-card" key={`${event.dia}-${event.titulo}`}>
                <div className="schedule-top">
                  <span className="schedule-day">{event.dia}</span>
                  <span className="schedule-time">{event.hora}</span>
                </div>
                <h3>{event.titulo}</h3>
                <p>{event.descripcion}</p>
                <div className="schedule-tags">
                  <span className={`badge ${platformClass(event.plataforma)}`}>{event.plataforma}</span>
                  <span className="badge badge-neutral">{event.tipo}</span>
                  {event.ejemplo ? <span className="badge badge-example">Ejemplo</span> : null}
                </div>
                {href ? (
                  <div className="schedule-footer">
                    <a className="schedule-link" href={href.href} {...(href.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {href.external ? "Abrir" : "Ir"} ↗
                    </a>
                  </div>
                ) : null}
              </article>
            );
          })
        )}
      </div>
    </>
  );
}
