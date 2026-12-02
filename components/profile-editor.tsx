"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CharacterPicker } from "@/components/character-picker";
import { updateProfileAction } from "@/lib/actions";
import type { CharacterId, SessionUser } from "@/lib/types";

export function ProfileEditor({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [characterId, setCharacterId] = useState<CharacterId>(user.characterId);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="form-grid"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setError(null);
        setMessage(null);
        startTransition(async () => {
          const result = await updateProfileAction({
            displayName: String(data.get("displayName") ?? ""),
            bio: String(data.get("bio") ?? ""),
            characterId,
          });
          if (!result.ok) setError(result.error);
          else {
            setMessage("Perfil guardado.");
            router.refresh();
          }
        });
      }}
    >
      <CharacterPicker value={characterId} onChange={setCharacterId} />
      <label className="field">
        Nombre visible
        <input name="displayName" defaultValue={user.displayName} required minLength={2} maxLength={40} />
      </label>
      <label className="field">
        Bio
        <textarea name="bio" defaultValue={user.bio} maxLength={280} />
      </label>
      <p className="fine-print">Tu usuario @{user.username} no cambia, para que el enlace de tu perfil se quede quieto.</p>
      {error ? <p className="form-note is-bad">{error}</p> : null}
      {message ? <p className="form-note is-ok">{message}</p> : null}
      <button className="btn btn-gold" type="submit" disabled={pending}>Guardar perfil</button>
    </form>
  );
}
