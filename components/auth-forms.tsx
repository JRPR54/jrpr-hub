"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CharacterPicker } from "@/components/character-picker";
import { signInAction, signUpAction } from "@/lib/actions";
import { EXAMPLE_PASSWORD, EXAMPLE_PEOPLE } from "@/lib/example-accounts";
import type { CharacterId } from "@/lib/types";

export function LoginForm({ demo }: { demo: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function submit(email: string, password: string) {
    setError(null);
    startTransition(async () => {
      const result = await signInAction(email, password);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.push("/journal");
      router.refresh();
    });
  }

  return (
    <div className="auth-card">
      <h1>Entrar</h1>
      <p className="fine-print">Tu journal es privado. El feed solo muestra lo que tú publicas.</p>
      <form
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          submit(String(data.get("email") ?? ""), String(data.get("password") ?? ""));
        }}
      >
        <label className="field">Correo<input name="email" type="email" autoComplete="email" required /></label>
        <label className="field">Contraseña<input name="password" type="password" autoComplete="current-password" required /></label>
        {error ? <p className="form-note is-bad">{error}</p> : null}
        <button className="btn btn-gold" type="submit" disabled={pending}>Entrar</button>
      </form>
      <p className="fine-print">¿Primera vez? <Link href="/registro">Crea tu personaje</Link>.</p>
      {demo ? (
        <div className="example-logins">
          <strong>Cuentas de ejemplo</strong>
          <p>Contraseña pública: {EXAMPLE_PASSWORD}. No son personas reales.</p>
          <div className="journal-actions-right">
            {EXAMPLE_PEOPLE.map((person) => (
              <button key={person.email} className="btn btn-secondary btn-sm" type="button" disabled={pending} onClick={() => submit(person.email, EXAMPLE_PASSWORD)}>
                {person.displayName}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [characterId, setCharacterId] = useState<CharacterId>("coqui");

  return (
    <div className="auth-card auth-card-wide">
      <h1>Crea tu personaje</h1>
      <p className="fine-print">El personaje es tu avatar en la comunidad. Puedes cambiarlo después. No promete resultados.</p>
      <form
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setError(null);
          setInfo(null);
          startTransition(async () => {
            const result = await signUpAction({
              email: String(data.get("email") ?? ""),
              password: String(data.get("password") ?? ""),
              username: String(data.get("username") ?? ""),
              displayName: String(data.get("displayName") ?? ""),
              characterId,
              bio: String(data.get("bio") ?? ""),
            });
            if (!result.ok) {
              setError(result.error);
              return;
            }
            if (result.data?.pending) {
              setInfo(result.message ?? "Revisa tu correo para confirmar la cuenta.");
              return;
            }
            router.push("/perfil");
            router.refresh();
          });
        }}
      >
        <CharacterPicker value={characterId} onChange={setCharacterId} />
        <div className="form-row-2">
          <label className="field">Nombre visible<input name="displayName" required minLength={2} maxLength={40} placeholder="Como quieres que te vean" /></label>
          <label className="field">Usuario<input name="username" required minLength={3} maxLength={20} placeholder="coqui_54" autoCapitalize="none" /></label>
        </div>
        <div className="form-row-2">
          <label className="field">Correo<input name="email" type="email" required autoComplete="email" /></label>
          <label className="field">Contraseña<input name="password" type="password" required minLength={8} autoComplete="new-password" /></label>
        </div>
        <label className="field">Bio, si quieres<textarea name="bio" maxLength={280} placeholder="Qué estás practicando. Sin promesas." /></label>
        {error ? <p className="form-note is-bad">{error}</p> : null}
        {info ? <p className="form-note is-ok">{info}</p> : null}
        <button className="btn btn-gold" type="submit" disabled={pending}>Crear cuenta</button>
      </form>
      <p className="fine-print">¿Ya tienes cuenta? <Link href="/entrar">Entra</Link>.</p>
    </div>
  );
}
