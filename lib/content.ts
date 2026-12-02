import linksJson from "@/data/links.json";
import noticiasJson from "@/data/noticias.json";
import semanaJson from "@/data/semana.json";

export interface OfficialLinks {
  nota?: string;
  discord: { url: string; etiqueta: string; pendienteConfigurar?: boolean };
  instagram: { url: string; usuario: string };
  youtube: { url: string; usuario: string };
  tiktok: { url: string; usuario: string };
}

export interface WeekEvent {
  dia: string;
  hora: string;
  titulo: string;
  plataforma: string;
  tipo: string;
  descripcion: string;
  url: string;
  ejemplo?: boolean;
}

export interface WeekFile {
  semana: string;
  zonaHoraria: string;
  esEjemplo: boolean;
  nota: string;
  eventos: WeekEvent[];
}

export interface NewsItem {
  id: string;
  categoria: string;
  fecha: string;
  titulo: string;
  resumen: string;
  fuenteNombre: string;
  fuenteUrl: string;
  ejemplo?: boolean;
}

export interface NewsFile {
  actualizado: string;
  esEjemplo: boolean;
  nota: string;
  noticias: NewsItem[];
}

export function getLinks(): OfficialLinks {
  return linksJson;
}

export function getWeekFile(): WeekFile {
  return semanaJson;
}

export function getNewsFile(): NewsFile {
  return noticiasJson;
}

export function safeHref(url: string): { href: string; external: boolean } | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  const internal: Record<string, string> = {
    "index.html": "/",
    "semana.html": "/semana",
    "journal.html": "/journal",
    "noticias.html": "/noticias",
    "membresia.html": "/membresia",
  };
  if (internal[trimmed]) return { href: internal[trimmed], external: false };
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return { href: trimmed, external: false };
  }
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return { href: trimmed, external: true };
  }
  return null;
}
