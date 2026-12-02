export const PR_TZ = "America/Puerto_Rico";

/** Fecha calendario YYYY-MM-DD en hora de Puerto Rico (AST, sin horario de verano). */
export function prToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PR_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  const year = dt.getUTCFullYear();
  const month = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const day = String(dt.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

/** Semana de ranking: lunes a domingo, hora de Puerto Rico. */
export function weekWindow(today = prToday()): {
  start: string;
  end: string;
  label: string;
  timeZone: "America/Puerto_Rico";
} {
  const [y, m, d] = today.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const weekday = dt.getUTCDay();
  const fromMonday = weekday === 0 ? -6 : 1 - weekday;
  const start = addDays(today, fromMonday);
  const end = addDays(start, 6);
  return {
    start,
    end,
    label: `Del ${formatHuman(start)} al ${formatHuman(end)}`,
    timeZone: "America/Puerto_Rico",
  };
}

export function inWeek(iso: string, start: string, end: string): boolean {
  return iso >= start && iso <= end;
}

const MONTHS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

export function formatHuman(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
