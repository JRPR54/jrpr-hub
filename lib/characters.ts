import type { CharacterId } from "@/lib/types";

export interface CharacterDef {
  id: CharacterId;
  name: string;
  blurb: string;
}

export const CHARACTERS: CharacterDef[] = [
  {
    id: "coqui",
    name: "Coquí",
    blurb: "Constante. Aparece todos los días, aunque sea un ratito.",
  },
  {
    id: "faro",
    name: "El Faro",
    blurb: "Protege el capital antes de buscar el siguiente trade.",
  },
  {
    id: "garita",
    name: "La Garita",
    blurb: "Observa el contexto antes de actuar.",
  },
  {
    id: "flamboyan",
    name: "Flamboyán",
    blurb: "Con color, pero siempre con un plan escrito.",
  },
  {
    id: "yunque",
    name: "El Yunque",
    blurb: "Firme cuando el mercado se pone lluvioso.",
  },
  {
    id: "lucero",
    name: "Lucero",
    blurb: "Estudia con calma y cierra el día con una nota.",
  },
];

export function isCharacterId(value: string): value is CharacterId {
  return CHARACTERS.some((c) => c.id === value);
}

export function characterById(id: string): CharacterDef {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
}
