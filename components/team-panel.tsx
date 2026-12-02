"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { connectorById, connectorsForRole, type ConnectorCatalog } from "@/lib/connectors";
import {
  createTeamDraftAction,
  decideTeamDraftAction,
  saveTeamCredentialAction,
  setTeamRoleAction,
} from "@/lib/team-actions";
import type { TeamView } from "@/lib/team-types";

export function TeamPanel({
  catalog,
  team,
  agentsOn,
}: {
  catalog: ConnectorCatalog;
  team: TeamView;
  agentsOn: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState("");
  const [ack, setAck] = useState(false);
  const [agentNote, setAgentNote] = useState<string | null>(null);

  const connected = new Map(team.credentials.map((item) => [item.connectorId, item.last4]));
  const chosen = new Map(team.roles.map((role) => [role.roleId, role.connectorId]));
  const latest = team.requests[0];

  function run(task: () => Promise<{ ok: boolean; error?: string }>, okText: string) {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      const result = await task();
      if (!result.ok) setError(result.error ?? "No se pudo guardar.");
      else setMessage(okText);
      router.refresh();
    });
  }

  return (
    <div className="team-stack">
      {message ? <p className="form-note is-ok">{message}</p> : null}
      {error ? <p className="form-note is-bad">{error}</p> : null}

      <section className="card">
        <h2>Llave de Anthropic</h2>
        <p className="fine-print">
          Es tuya, con límite de gasto. JRPR no pone una llave compartida. Aquí solo verás si quedó conectada y los últimos 4 caracteres.
        </p>
        <SecretRow
          connectorId="anthropic"
          last4={connected.get("anthropic")}
          disabled={pending}
          onSave={(secret) =>
            run(async () => saveTeamCredentialAction("anthropic", secret), "Llave guardada. No se muestra completa.")
          }
        />
      </section>

      {catalog.roles.map((role) => (
        <section className="card" key={role.id}>
          <h2>{role.nombre}</h2>
          <p className="fine-print">{role.descripcion}</p>
          <div className="connector-list">
            {connectorsForRole(role.id).map((connector) => {
              const selected = chosen.get(role.id) === connector.id;
              return (
                <article key={connector.id} className={selected ? "connector is-selected" : "connector"}>
                  <label className="connector-pick">
                    <input
                      type="radio"
                      name={role.id}
                      checked={selected}
                      disabled={pending}
                      onChange={() =>
                        run(
                          () => setTeamRoleAction(role.id, connector.id),
                          `${connector.nombre} quedó en ${role.nombre}.`,
                        )
                      }
                    />
                    <span>
                      <strong>{connector.nombre}</strong>
                      {connector.fase ? <span className="badge badge-example">{connector.fase}</span> : null}
                    </span>
                  </label>
                  <div className="feed-icons">
                    <span className={connector.riesgo === "alto" ? "badge badge-red" : connector.riesgo === "medio" ? "badge badge-gold" : "badge badge-green"}>
                      Riesgo {connector.riesgo}
                    </span>
                    <span className={connector.gratis ? "badge badge-info" : "badge badge-neutral"}>
                      {connector.gratis ? "Gratis" : "De pago"}
                    </span>
                    {connector.voces ? <span className="badge badge-gold">Voces es-PR: {connector.voces.join(" y ")}</span> : null}
                    {connector.redes ? <span className="badge badge-neutral">{connector.redes.join(" · ")}</span> : null}
                  </div>
                  <p>{connector.credencial}</p>
                  <p className="fine-print">{connector.notaGratis}</p>
                  <a href={connector.github} target="_blank" rel="noopener noreferrer">Código en GitHub ↗</a>
                  {connector.guardaSecreto ? (
                    <SecretRow
                      connectorId={connector.id}
                      last4={connected.get(connector.id)}
                      disabled={pending || !selected}
                      onSave={(secret) =>
                        run(
                          () => saveTeamCredentialAction(connector.id, secret),
                          "Token guardado. Solo ves los últimos 4.",
                        )
                      }
                    />
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section className="card">
        <h2>Aprobación antes de publicar</h2>
        <p>
          Cada envío del equipo queda en borrador hasta que tú lo apruebes. Los agentes están {agentsOn ? "prendidos en el servidor" : "apagados"}: con el interruptor apagado no sale nada hacia Anthropic ni hacia las redes.
        </p>
        <label className="field">
          Borrador educativo
          <textarea
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            maxLength={800}
            placeholder="Ejemplo: un guion de 30 segundos sobre por qué el journal importa más que el resultado del día. Sin decirle a nadie qué comprar."
          />
        </label>
        <button
          className="btn btn-secondary"
          type="button"
          disabled={pending}
          onClick={() => run(() => createTeamDraftAction(summary), "Borrador guardado. Falta tu aprobación.")}
        >
          Guardar borrador
        </button>

        {latest ? (
          <div className="approval-box">
            <span className={latest.status === "aprobado" ? "badge badge-green" : latest.status === "rechazado" ? "badge badge-red" : "badge badge-gold"}>
              {latest.status}
            </span>
            <p>{latest.summary}</p>
            {latest.status === "pendiente" ? (
              <>
                <label className="ack">
                  <input type="checkbox" checked={ack} onChange={(event) => setAck(event.target.checked)} />
                  Yo apruebo este envío. No es una señal ni asesoría financiera.
                </label>
                <div className="journal-actions-right">
                  <button
                    className="btn btn-gold btn-sm"
                    type="button"
                    disabled={pending || !ack}
                    onClick={() =>
                      run(() => decideTeamDraftAction(latest.id, true, true), "Envío aprobado por ti. Todavía no se publicó.")
                    }
                  >
                    Aprobar envío
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    type="button"
                    disabled={pending}
                    onClick={() => run(() => decideTeamDraftAction(latest.id, false, false), "Envío rechazado.")}
                  >
                    Rechazar
                  </button>
                </div>
              </>
            ) : null}
            {latest.status === "aprobado" ? (
              <button
                className="btn btn-secondary btn-sm"
                type="button"
                disabled={pending}
                onClick={() => {
                  setAgentNote(null);
                  startTransition(async () => {
                    const response = await fetch("/api/equipo/mensaje", {
                      method: "POST",
                      headers: { "content-type": "application/json" },
                      body: JSON.stringify({ requestId: latest.id }),
                    });
                    const payload = (await response.json()) as { ok: boolean; error?: string; text?: string };
                    setAgentNote(payload.ok ? payload.text ?? "Listo." : payload.error ?? "No se pudo preguntar.");
                  });
                }}
              >
                Preguntar al agente
              </button>
            ) : null}
            {agentNote ? <p className="form-note">{agentNote}</p> : null}
          </div>
        ) : (
          <p className="fine-print">Todavía no hay borradores. Nada se puede publicar.</p>
        )}
      </section>
    </div>
  );
}

function SecretRow({
  connectorId,
  last4,
  disabled,
  onSave,
}: {
  connectorId: string;
  last4?: string;
  disabled: boolean;
  onSave: (secret: string) => void;
}) {
  const [value, setValue] = useState("");
  const known = connectorById(connectorId);
  return (
    <form
      className="secret-row"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(value);
        setValue("");
      }}
    >
      <label className="sr-only" htmlFor={`secret-${connectorId}`}>
        Credencial de {known?.nombre ?? connectorId}
      </label>
      <input
        id={`secret-${connectorId}`}
        type="password"
        autoComplete="new-password"
        spellCheck={false}
        value={value}
        placeholder={last4 ? "Reemplazar token" : "Pegar token"}
        onChange={(event) => setValue(event.target.value)}
      />
      <button className="btn btn-secondary btn-sm" type="submit" disabled={disabled || value.trim().length < 8}>
        Guardar cifrado
      </button>
      {last4 ? <span className="badge badge-green">conectado ✓ ····{last4}</span> : <span className="badge badge-neutral">sin conectar</span>}
    </form>
  );
}
