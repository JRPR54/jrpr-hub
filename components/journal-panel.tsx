"use client";

import { useEffect, useMemo, useState, useTransition, type FormEvent, type InputHTMLAttributes } from "react";
import { useRouter } from "next/navigation";
import { EMOTIONS } from "@/lib/catalog";
import {
  addLessonAction,
  createTradeAction,
  deleteTradeAction,
  importLegacyAction,
  loadExamplesAction,
  publishTradeAction,
} from "@/lib/actions";
import type { LegacyJournalRow } from "@/lib/legacy";
import { computePnl, formatMoney, formatPct } from "@/lib/pnl";
import { journalStats } from "@/lib/stats";
import type { Direction, JournalTrade, Rating } from "@/lib/types";

const LEGACY_KEY = "jrpr_hub_journal_v1";
const IMPORTED_KEY = "jrpr_hub_journal_v1_imported";

export function JournalPanel({ trades }: { trades: JournalTrade[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [legacyCount, setLegacyCount] = useState(0);
  const [ratingFilter, setRatingFilter] = useState<"Todos" | Rating>("Todos");
  const [query, setQuery] = useState("");
  const [direction, setDirection] = useState<Direction>("long");
  const [entry, setEntry] = useState("");
  const [exitPrice, setExitPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [fees, setFees] = useState("0");
  const [publishId, setPublishId] = useState<string | null>(null);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    try {
      if (localStorage.getItem(IMPORTED_KEY)) return;
      const raw = localStorage.getItem(LEGACY_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) setLegacyCount(parsed.length);
    } catch {
      setLegacyCount(0);
    }
  }, []);

  const stats = useMemo(() => journalStats(trades), [trades]);
  const preview = computePnl(direction, Number(entry), Number(exitPrice), Number(quantity), Number(fees) || 0);
  const filtered = trades.filter((trade) => {
    if (ratingFilter !== "Todos" && trade.rating !== ratingFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [trade.ticker, trade.emotion, trade.notes, trade.lesson, trade.direction, trade.tradedOn]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  function run(task: () => Promise<{ ok: boolean; error?: string; message?: string }>, okText?: string) {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const result = await task();
      if (!result.ok) {
        setError(result.error ?? "No se pudo completar.");
        return;
      }
      setMessage(result.message ?? okText ?? "Listo.");
      router.refresh();
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const formEl = event.currentTarget;
    run(async () => {
      const result = await createTradeAction({
        ticker: String(form.get("ticker") ?? ""),
        direction,
        entry: Number(entry),
        exit: Number(exitPrice),
        quantity: Number(quantity),
        fees: Number(fees) || 0,
        emotion: String(form.get("emotion") ?? EMOTIONS[0]),
        rating: String(form.get("rating") ?? "A") as Rating,
        notes: String(form.get("notes") ?? ""),
        lesson: String(form.get("lesson") ?? ""),
        tradedOn: String(form.get("tradedOn") ?? ""),
        isExample: false,
      });
      if (result.ok) {
        formEl.reset();
        setEntry("");
        setExitPrice("");
        setQuantity("");
        setFees("0");
        setDirection("long");
      }
      return result;
    });
  }

  function importLegacy() {
    run(async () => {
      const raw = localStorage.getItem(LEGACY_KEY);
      const rows = raw ? (JSON.parse(raw) as LegacyJournalRow[]) : [];
      const result = await importLegacyAction(rows);
      if (result.ok) localStorage.setItem(IMPORTED_KEY, new Date().toISOString());
      setLegacyCount(0);
      return result;
    });
  }

  function exportCsv() {
    if (!trades.length) return;
    const headers = ["Fecha", "Activo", "Direccion", "Entrada", "Salida", "Cantidad", "Comisiones", "PnL_USD", "Retorno_Pct", "Emocion", "Rating", "Ejemplo", "Leccion", "Notas"];
    const lines = trades.map((trade) =>
      [
        trade.tradedOn,
        trade.ticker,
        trade.direction,
        trade.entry,
        trade.exit,
        trade.quantity,
        trade.fees.toFixed(2),
        trade.pnl.toFixed(2),
        trade.returnPct.toFixed(2),
        trade.emotion,
        trade.rating,
        trade.isExample ? "Si" : "No",
        trade.lesson,
        trade.notes,
      ].map(csvCell).join(","),
    );
    const blob = new Blob(["\uFEFF" + headers.join(",") + "\r\n" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `jrpr-journal-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("CSV exportado. El archivo se queda en tu dispositivo.");
  }

  return (
    <div>
      {message ? <p className="form-note is-ok">{message}</p> : null}
      {error ? <p className="form-note is-bad">{error}</p> : null}
      {legacyCount > 0 ? (
        <div className="notice-banner is-privacy" style={{ marginBottom: 16 }}>
          <div>
            <strong>Encontramos tu journal anterior.</strong> Hay {legacyCount} trades guardados en este navegador. Puedes pasarlos una vez a tu cuenta. El archivo local no se borra.
          </div>
          <button className="btn btn-secondary btn-sm" type="button" disabled={pending} onClick={importLegacy}>
            Importar a mi cuenta
          </button>
        </div>
      ) : null}
      {trades.some((trade) => trade.isExample) ? (
        <div className="notice-banner is-example" style={{ marginBottom: 16 }}>
          Hay trades marcados como <strong>Ejemplo</strong>. No dan XP ni entran en el ranking de una cuenta real.
        </div>
      ) : null}

      <div className="stats-grid" aria-label="Estadísticas del journal">
        <Stat label="Trades" value={String(stats.total)} sub={stats.total ? `${stats.wins} a favor · ${stats.losses} en contra · ${stats.breakeven} tablas` : "Registra el primero"} />
        <Stat label="Win rate" value={stats.winRate !== null ? `${stats.winRate}%` : "—"} sub="Cuenta trades, no dólares" />
        <Stat label="P&L personal" value={formatMoney(stats.totalPnl)} sub="Solo tú lo ves. No entra al ranking." tone={stats.totalPnl > 0 ? "up" : stats.totalPnl < 0 ? "down" : undefined} />
        <Stat label="Peor fuga" value={stats.worstLeak?.label ?? (stats.total ? "Sin fugas" : "—")} sub={stats.worstLeak ? `${formatMoney(stats.worstLeak.pnl)} en ${stats.worstLeak.count} trades` : "La emoción que más te cuesta"} tone={stats.worstLeak ? "down" : undefined} />
      </div>

      <div className="journal-layout">
        <section className="form-card" aria-labelledby="form-title">
          <h2 id="form-title">Registrar trade</h2>
          <p className="fine-print">El P&L se calcula solo. El dólar se queda en tu journal.</p>
          <form className="form-grid" onSubmit={onSubmit}>
            <div className="form-row-2">
              <Field label="Fecha" name="tradedOn" type="date" required defaultValue={todayValue()} />
              <Field label="Ticker" name="ticker" placeholder="SPY" required maxLength={16} />
            </div>
            <div className="form-row-2">
              <label className="field">
                Dirección
                <select value={direction} onChange={(event) => setDirection(event.target.value as Direction)}>
                  <option value="long">Long (alza)</option>
                  <option value="short">Short (baja)</option>
                </select>
              </label>
              <label className="field">
                Cantidad
                <input value={quantity} onChange={(event) => setQuantity(event.target.value)} type="number" min="0" step="any" required placeholder="10" />
              </label>
            </div>
            <div className="form-row-2">
              <label className="field">
                Precio entrada
                <input value={entry} onChange={(event) => setEntry(event.target.value)} type="number" min="0" step="any" required />
              </label>
              <label className="field">
                Precio salida
                <input value={exitPrice} onChange={(event) => setExitPrice(event.target.value)} type="number" min="0" step="any" required />
              </label>
            </div>
            <div className="form-row-2">
              <label className="field">
                Comisiones ($)
                <input value={fees} onChange={(event) => setFees(event.target.value)} type="number" min="0" step="any" />
              </label>
              <label className="field">
                Emoción
                <select name="emotion" defaultValue={EMOTIONS[0]}>
                  {EMOTIONS.map((emotion) => <option key={emotion}>{emotion}</option>)}
                </select>
              </label>
            </div>
            <div className="pnl-preview" aria-live="polite">
              <span>P&L de tu journal</span>
              <span className={preview.pnl > 0 ? "trade-pnl is-positive" : preview.pnl < 0 ? "trade-pnl is-negative" : "trade-pnl"}>
                {preview.valid ? `${formatMoney(preview.pnl)} (${formatPct(preview.returnPct)})` : "$0.00"}
              </span>
            </div>
            <fieldset className="rating-picker">
              <legend>Rating de ejecución</legend>
              {(["A", "B", "C"] as const).map((rating) => (
                <label key={rating} className="rating-option">
                  <input type="radio" name="rating" value={rating} defaultChecked={rating === "A"} />
                  <span data-rating={rating}>
                    <span className="rating-letter">{rating}</span>
                    <span className="rating-desc">{rating === "A" ? "Según plan" : rating === "B" ? "Parcial" : "Fuera de plan"}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            <label className="field">
              Notas
              <textarea name="notes" placeholder="Qué hiciste y qué ajustarías." />
            </label>
            <label className="field">
              Lección si salió en contra
              <textarea name="lesson" placeholder="Mínimo 10 caracteres para sumar XP. No es un consejo para otras personas." />
            </label>
            <button className="btn btn-gold" type="submit" disabled={pending}>Guardar en mi journal</button>
          </form>
        </section>

        <section>
          <div className="journal-actions-bar">
            <div className="filter-group">
              {(["Todos", "A", "B", "C"] as const).map((rating) => (
                <button key={rating} type="button" className={ratingFilter === rating ? "filter-btn is-active" : "filter-btn"} onClick={() => setRatingFilter(rating)}>
                  {rating === "Todos" ? "Todos" : `Rating ${rating}`}
                </button>
              ))}
            </div>
            <div className="journal-actions-right">
              <input className="search-input" type="search" placeholder="Buscar ticker o nota" value={query} onChange={(event) => setQuery(event.target.value)} />
              <button className="btn btn-secondary btn-sm" type="button" onClick={exportCsv} disabled={!trades.length}>Exportar CSV</button>
              <button className="btn btn-ghost btn-sm" type="button" disabled={pending} onClick={() => run(() => loadExamplesAction())}>Cargar ejemplos</button>
            </div>
          </div>

          <div className="trades-list">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <h3>{trades.length ? "Sin coincidencias" : "Tu journal está listo"}</h3>
                <p>{trades.length ? "Ningún trade coincide con el filtro." : "El primer trade de hoy suma XP de journal. Si sale en contra y escribes la lección, suma otro poco."}</p>
              </div>
            ) : filtered.map((trade) => (
              <article className="trade-card" key={trade.id}>
                <div className="trade-top">
                  <div className="trade-title-row">
                    <span className="trade-symbol">{trade.ticker}</span>
                    <span className={trade.direction === "long" ? "badge badge-info" : "badge badge-neutral"}>{trade.direction === "long" ? "Long" : "Short"}</span>
                    <span className={trade.rating === "A" ? "badge badge-green" : trade.rating === "B" ? "badge badge-gold" : "badge badge-red"}>Rating {trade.rating}</span>
                    <span className="badge badge-neutral">{trade.emotion}</span>
                    {trade.isExample ? <span className="badge badge-example">Ejemplo</span> : null}
                    {trade.shared ? <span className="badge badge-info">En la comunidad</span> : null}
                  </div>
                  <div className={trade.pnl > 0 ? "trade-pnl is-positive" : trade.pnl < 0 ? "trade-pnl is-negative" : "trade-pnl"}>{formatMoney(trade.pnl)}</div>
                </div>
                <div className="trade-details">
                  <span>Entrada <strong>{trade.entry}</strong></span>
                  <span>Salida <strong>{trade.exit}</strong></span>
                  <span>Cantidad <strong>{trade.quantity}</strong></span>
                  <span>Retorno <strong>{formatPct(trade.returnPct)}</strong></span>
                  <span>Fecha <strong>{trade.tradedOn}</strong></span>
                </div>
                {trade.notes ? <p className="trade-notes">{trade.notes}</p> : null}
                {trade.lesson ? <p className="trade-notes">Lección: {trade.lesson}</p> : null}
                {publishId === trade.id ? (
                  <form
                    className="form-grid"
                    onSubmit={(event) => {
                      event.preventDefault();
                      run(async () => {
                        const result = await publishTradeAction(trade.id, caption);
                        if (result.ok) setPublishId(null);
                        return result;
                      });
                    }}
                  >
                    <label className="field">
                      Qué quieres contar
                      <textarea value={caption} onChange={(event) => setCaption(event.target.value)} maxLength={280} />
                    </label>
                    <p className="fine-print">En el feed se ve la dirección y si fue a favor o en contra. El monto en dólares no se publica.</p>
                    <div className="journal-actions-right">
                      <button className="btn btn-gold btn-sm" type="submit" disabled={pending}>Publicar</button>
                      <button className="btn btn-ghost btn-sm" type="button" onClick={() => setPublishId(null)}>Cancelar</button>
                    </div>
                  </form>
                ) : null}
                <div className="trade-footer">
                  <span>{trade.shared ? "Ya está en el feed" : "Privado"}</span>
                  <div className="journal-actions-right">
                    {!trade.shared ? (
                      <button
                        className="btn btn-secondary btn-sm"
                        type="button"
                        onClick={() => {
                          setPublishId(trade.id);
                          setCaption(`Me fui ${trade.direction} en ${trade.ticker}. `);
                        }}
                      >
                        Compartir proceso
                      </button>
                    ) : null}
                    {trade.pnl < 0 && trade.lesson.trim().length < 10 ? (
                      <LessonButton
                        disabled={pending}
                        onSave={(lesson) => run(() => addLessonAction(trade.id, lesson))}
                      />
                    ) : null}
                    <button
                      className="btn btn-danger-ghost btn-sm"
                      type="button"
                      disabled={pending}
                      onClick={() => {
                        if (window.confirm("¿Borrar este trade de tu journal?")) {
                          run(() => deleteTradeAction(trade.id), "Trade eliminado.");
                        }
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="breakdown-grid">
            <article className="card">
              <h3>Por rating</h3>
              <ul className="breakdown-list">
                {(["A", "B", "C"] as const).map((rating) => (
                  <li className="breakdown-item" key={rating}>
                    <span>Rating {rating} ({stats.byRating[rating].count})</span>
                    <strong>{formatMoney(stats.byRating[rating].pnl)}</strong>
                  </li>
                ))}
              </ul>
            </article>
            <article className="card">
              <h3>Por emoción</h3>
              <ul className="breakdown-list">
                {stats.byEmotion.length === 0 ? <li className="breakdown-item">Todavía no hay emociones.</li> : stats.byEmotion.map((item) => (
                  <li className="breakdown-item" key={item.name}>
                    <span>{item.name} ({item.count})</span>
                    <strong>{formatMoney(item.pnl)}</strong>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub: string; tone?: "up" | "down" }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className={tone === "up" ? "stat-value is-positive" : tone === "down" ? "stat-value is-negative" : "stat-value"}>{value}</div>
      <div className="stat-sub">{sub}</div>
    </div>
  );
}

function Field(props: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, ...input } = props;
  return (
    <label className="field">
      {label}
      <input {...input} />
    </label>
  );
}

function LessonButton({ onSave, disabled }: { onSave: (lesson: string) => void; disabled: boolean }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  if (!open) {
    return <button className="btn btn-secondary btn-sm" type="button" onClick={() => setOpen(true)}>Escribir lección</button>;
  }
  return (
    <form
      className="lesson-inline"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(value);
      }}
    >
      <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Qué aprendiste" minLength={10} required />
      <button className="btn btn-gold btn-sm" type="submit" disabled={disabled}>Sumar XP</button>
    </form>
  );
}

function todayValue() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function csvCell(value: string | number) {
  let str = String(value ?? "");
  if (/^[=+\-@]/.test(str)) str = `'${str}`;
  if (/[",\r\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}
