import type { Metadata } from "next";
import Link from "next/link";
import { CharacterAvatar } from "@/components/character-avatar";
import { ProfileEditor } from "@/components/profile-editor";
import { XpBar } from "@/components/xp-bar";
import { getMyProgress } from "@/lib/data";
import { BADGES, XP } from "@/lib/game";
import { XP_KIND_LABELS } from "@/lib/catalog";
import { characterById } from "@/lib/characters";

export const metadata: Metadata = { title: "Mi perfil" };

export default async function PerfilPage() {
  const progress = await getMyProgress();
  if (!progress) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>Tu perfil</h1>
            <p>Entra para ver tu nivel, tu racha y tus insignias.</p>
            <Link className="btn btn-gold" href="/entrar">Entrar</Link>
          </div>
        </div>
      </section>
    );
  }
  const { user, badges, events } = progress;
  const earned = new Set(badges.map((badge) => badge.id));
  const character = characterById(user.characterId);
  return (
    <>
      <section className="page-hero">
        <div className="container profile-hero">
          <CharacterAvatar id={user.characterId} size={96} title={character.name} />
          <div>
            <span className="section-eyebrow">{character.name}</span>
            <h1>{user.displayName}</h1>
            <p className="lead">@{user.username} · racha de {user.streakDays} {user.streakDays === 1 ? "día" : "días"}</p>
            {user.isExample ? <span className="badge badge-example">Ejemplo</span> : null}
            {user.bio ? <p>{user.bio}</p> : null}
            <XpBar xp={user.xp} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container profile-layout">
          <div>
            <h2>Insignias</h2>
            <div className="badge-grid">
              {BADGES.map((badge) => (
                <article key={badge.id} className={earned.has(badge.id) ? "badge-card is-earned" : "badge-card"}>
                  <strong>{badge.name}</strong>
                  <p>{badge.description}</p>
                  <span>{earned.has(badge.id) ? "Conseguida" : "Por conseguir"}</span>
                </article>
              ))}
            </div>
            <h2>XP reciente</h2>
            {events.length === 0 ? <p className="fine-print">Todavía no hay XP. El primer trade de hoy lo empieza.</p> : (
              <ul className="breakdown-list">
                {events.map((event) => (
                  <li className="breakdown-item" key={event.id}>
                    <span>{XP_KIND_LABELS[event.kind] ?? event.kind}</span>
                    <strong>+{event.xp} XP</strong>
                  </li>
                ))}
              </ul>
            )}
            <p className="fine-print">
              Journal del día +{XP.journalDay} XP. Racha que sigue +{XP.streakDay}. Lección después de un trade en contra +{XP.lessonOnLoss}. Compartir el proceso +{XP.publish}. Nada de esto depende del dinero del trade.
            </p>
          </div>
          <aside className="card">
            <h2>Editar</h2>
            <ProfileEditor user={user} />
            <p className="fine-print">Tu perfil público: <Link href={`/u/${user.username}`}>/u/{user.username}</Link></p>
          </aside>
        </div>
      </section>
    </>
  );
}
