import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CharacterAvatar } from "@/components/character-avatar";
import { XpBar } from "@/components/xp-bar";
import { getPublicProfile } from "@/lib/data";
import { BADGES } from "@/lib/game";
import { characterById } from "@/lib/characters";

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }): Promise<Metadata> {
  const { username } = await params;
  return { title: `@${username}` };
}

export default async function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const profile = await getPublicProfile(username);
  if (!profile) notFound();
  const character = characterById(profile.characterId);
  const earned = new Set(profile.badges.map((badge) => badge.id));
  return (
    <>
      <section className="page-hero">
        <div className="container profile-hero">
          <CharacterAvatar id={profile.characterId} size={96} title={character.name} />
          <div>
            <span className="section-eyebrow">{character.name}</span>
            <h1>{profile.displayName}</h1>
            <p className="lead">@{profile.username} · racha de {profile.streakDays} {profile.streakDays === 1 ? "día" : "días"}</p>
            {profile.isExample ? <span className="badge badge-example">Ejemplo · perfil ficticio</span> : null}
            {profile.bio ? <p>{profile.bio}</p> : null}
            <XpBar xp={profile.xp} />
            <p className="fine-print">El journal y el P&L en dólares no se muestran. Solo lo que esta persona publicó.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>Insignias</h2>
          <div className="badge-grid">
            {BADGES.filter((badge) => earned.has(badge.id)).map((badge) => (
              <article key={badge.id} className="badge-card is-earned">
                <strong>{badge.name}</strong>
                <p>{badge.description}</p>
              </article>
            ))}
            {earned.size === 0 ? <p className="fine-print">Todavía no hay insignias públicas.</p> : null}
          </div>
          <h2>En la comunidad</h2>
          {profile.posts.length === 0 ? (
            <p className="fine-print">No ha publicado trades. <Link href="/comunidad">Volver al feed</Link>.</p>
          ) : (
            <div className="feed-list">
              {profile.posts.map((post) => (
                <article key={post.id} className="card feed-card">
                  <p className="feed-caption">{post.caption}</p>
                  <div className="feed-icons">
                    <span className={post.direction === "long" ? "dir-icon is-long" : "dir-icon is-short"}>
                      {post.direction === "long" ? "↑ Long" : "↓ Short"}
                    </span>
                    <span className="badge badge-neutral">{post.ticker}</span>
                    <span className={post.result === "win" ? "badge badge-green" : post.result === "loss" ? "badge badge-red" : "badge badge-neutral"}>
                      {post.result === "win" ? "A favor" : post.result === "loss" ? "En contra" : "En tablas"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
