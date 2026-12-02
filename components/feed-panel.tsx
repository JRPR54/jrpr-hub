"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CharacterAvatar } from "@/components/character-avatar";
import { REPORT_REASONS, REACTIONS } from "@/lib/catalog";
import { commentAction, deleteCommentAction, deletePostAction, reactAction, reportPostAction } from "@/lib/actions";
import { levelFromXp } from "@/lib/game";
import type { FeedPost, ReactionKind, SessionUser } from "@/lib/types";

export function FeedPanel({ posts, user }: { posts: FeedPost[]; user: SessionUser | null }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  function run(task: () => Promise<{ ok: boolean; error?: string; message?: string }>) {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const result = await task();
      if (!result.ok) setError(result.error ?? "No se pudo completar.");
      else setMessage(result.message ?? "Listo.");
      router.refresh();
    });
  }

  return (
    <div className="feed-list">
      {message ? <p className="form-note is-ok">{message}</p> : null}
      {error ? <p className="form-note is-bad">{error}</p> : null}
      {posts.length === 0 ? (
        <div className="empty-state">
          <h3>El feed está en calma</h3>
          <p>Cuando alguien publique un trade de su journal, aparece aquí. Sin montos y sin señales.</p>
        </div>
      ) : posts.map((post) => (
        <article className="card feed-card" key={post.id}>
          <header className="feed-head">
            <Link href={`/u/${post.author.username}`} className="feed-author">
              <CharacterAvatar id={post.author.characterId} size={48} />
              <span>
                <strong>{post.author.displayName}</strong>
                <span>@{post.author.username} · Nv {levelFromXp(post.author.xp)} · racha {post.author.streakDays}</span>
              </span>
            </Link>
            {post.isExample || post.author.isExample ? <span className="badge badge-example">Ejemplo</span> : null}
          </header>
          <p className="feed-caption">{post.caption}</p>
          <div className="feed-icons" aria-label="Datos del trade, sin monto">
            <span className={post.direction === "long" ? "dir-icon is-long" : "dir-icon is-short"} title={post.direction === "long" ? "Long" : "Short"}>
              {post.direction === "long" ? "↑" : "↓"} {post.direction === "long" ? "Long" : "Short"}
            </span>
            <span className="badge badge-neutral">{post.ticker}</span>
            <span className={post.result === "win" ? "badge badge-green" : post.result === "loss" ? "badge badge-red" : "badge badge-neutral"}>
              {post.result === "win" ? "A favor" : post.result === "loss" ? "En contra" : "En tablas"}
            </span>
            <span className={post.rating === "A" ? "badge badge-green" : post.rating === "B" ? "badge badge-gold" : "badge badge-red"}>Rating {post.rating}</span>
            <span className="badge badge-neutral">{post.emotion}</span>
          </div>
          <div className="reaction-row">
            {REACTIONS.map((reaction) => (
              <button
                key={reaction.id}
                type="button"
                className={post.myReaction === reaction.id ? "reaction is-on" : "reaction"}
                title={reaction.hint}
                disabled={pending || !user}
                onClick={() => run(() => reactAction(post.id, reaction.id as ReactionKind))}
              >
                <ReactionIcon kind={reaction.id} />
                {reaction.label}
                <span>{post.reactions[reaction.id]}</span>
              </button>
            ))}
          </div>
          {!user ? <p className="fine-print">Entra a tu cuenta para reaccionar o comentar.</p> : null}
          <ul className="comment-list">
            {post.comments.map((comment) => (
              <li key={comment.id}>
                <Link href={`/u/${comment.author.username}`}>@{comment.author.username}</Link>
                <span>{comment.body}</span>
                {user?.id === comment.userId ? (
                  <button type="button" className="text-button" disabled={pending} onClick={() => run(() => deleteCommentAction(comment.id))}>
                    Borrar
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
          {user ? (
            <form
              className="comment-form"
              onSubmit={(event) => {
                event.preventDefault();
                const form = event.currentTarget;
                const body = new FormData(form).get("body");
                run(async () => {
                  const result = await commentAction(post.id, String(body ?? ""));
                  if (result.ok) form.reset();
                  return result;
                });
              }}
            >
              <input name="body" maxLength={500} placeholder="Comenta el proceso, no des una señal" required />
              <button className="btn btn-secondary btn-sm" type="submit" disabled={pending}>Comentar</button>
            </form>
          ) : null}
          <div className="feed-actions">
            {user?.id === post.userId ? (
              <button
                type="button"
                className="btn btn-danger-ghost btn-sm"
                disabled={pending}
                onClick={() => {
                  if (window.confirm("¿Borrar esta publicación? Tu trade sigue en el journal.")) {
                    run(() => deletePostAction(post.id));
                  }
                }}
              >
                Borrar mi publicación
              </button>
            ) : user ? (
              <ReportBox disabled={pending || post.reportedByMe} reported={post.reportedByMe} onSubmit={(reason, note) => run(() => reportPostAction(post.id, reason, note))} />
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

function ReactionIcon({ kind }: { kind: ReactionKind }) {
  if (kind === "fuego") return <span aria-hidden="true">🔥</span>;
  if (kind === "disciplina") return <span aria-hidden="true">🧭</span>;
  if (kind === "aprendizaje") return <span aria-hidden="true">📘</span>;
  return <span aria-hidden="true">🤝</span>;
}

function ReportBox({
  reported,
  disabled,
  onSubmit,
}: {
  reported: boolean;
  disabled: boolean;
  onSubmit: (reason: string, note: string) => void;
}) {
  const [open, setOpen] = useState(false);
  if (reported) return <span className="fine-print">Reporte enviado. Gracias.</span>;
  if (!open) {
    return <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(true)}>Reportar</button>;
  }
  return (
    <form
      className="report-box"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        onSubmit(String(data.get("reason") ?? ""), String(data.get("note") ?? ""));
      }}
    >
      <select name="reason" defaultValue="no_educativo" aria-label="Motivo del reporte">
        {REPORT_REASONS.map((reason) => <option key={reason.id} value={reason.id}>{reason.label}</option>)}
      </select>
      <input name="note" placeholder="Nota opcional" maxLength={300} />
      <button className="btn btn-secondary btn-sm" type="submit" disabled={disabled}>Enviar reporte</button>
    </form>
  );
}
