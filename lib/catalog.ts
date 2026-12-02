import type { ReactionKind, ReportReason } from "@/lib/types";

export const EMOTIONS = [
  "Calma / Disciplinado",
  "FOMO",
  "Ansiedad",
  "Impaciencia",
  "Revenge trading",
  "Exceso de confianza",
  "Miedo",
  "Otro",
] as const;

export const REACTIONS: { id: ReactionKind; label: string; hint: string }[] = [
  { id: "fuego", label: "Fuego", hint: "Ánimo para seguir el proceso" },
  { id: "disciplina", label: "Disciplina", hint: "Respetaste el plan" },
  { id: "aprendizaje", label: "Aprendí", hint: "Me dejó una lección" },
  { id: "respeto", label: "Respeto", hint: "Gracias por compartir" },
];

export const REPORT_REASONS: { id: ReportReason; label: string }[] = [
  { id: "spam", label: "Spam o publicidad" },
  { id: "no_educativo", label: "No es una bitácora: parece una señal" },
  { id: "acoso", label: "Acoso o falta de respeto" },
  { id: "otro", label: "Otra razón" },
];

export const XP_KIND_LABELS: Record<string, string> = {
  journal_day: "Journal del día",
  streak_day: "La racha sigue",
  lesson_on_loss: "Lección después de un trade en contra",
  publish: "Compartiste el proceso con la comunidad",
};

export const LESSON_MIN = 10;
