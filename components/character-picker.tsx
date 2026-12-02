"use client";

import { CHARACTERS } from "@/lib/characters";
import type { CharacterId } from "@/lib/types";
import { CharacterAvatar } from "@/components/character-avatar";

export function CharacterPicker({
  value,
  onChange,
}: {
  value: CharacterId;
  onChange: (id: CharacterId) => void;
}) {
  return (
    <div className="character-grid" role="listbox" aria-label="Elige tu personaje">
      {CHARACTERS.map((character) => {
        const selected = value === character.id;
        return (
          <button
            key={character.id}
            type="button"
            className={selected ? "character-option is-selected" : "character-option"}
            onClick={() => onChange(character.id)}
            aria-pressed={selected}
          >
            <CharacterAvatar id={character.id} size={72} />
            <strong>{character.name}</strong>
            <span>{character.blurb}</span>
          </button>
        );
      })}
    </div>
  );
}
