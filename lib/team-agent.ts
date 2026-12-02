import { connectorById } from "@/lib/connectors";
import { approvedSummaryFor, getMyTeam, serverCredential } from "@/lib/data/team";
import { agentsEnabled } from "@/lib/data/vault-demo";
import { SYSTEM, buildMessagesBody, type McpServerParam } from "@/lib/team-payload";

export async function runTeamAgent(userId: string, requestId: string): Promise<
  { ok: true; text: string } | { ok: false; error: string; enabled: boolean }
> {
  if (!agentsEnabled()) {
    return {
      ok: false,
      enabled: false,
      error: "Los agentes están apagados. Nada se envió a Anthropic ni a las redes.",
    };
  }

  const summary = await approvedSummaryFor(userId, requestId);
  if (!summary) {
    return { ok: false, enabled: true, error: "Ese envío no está aprobado por ti." };
  }

  const model = process.env.ANTHROPIC_MODEL?.trim();
  const beta = process.env.ANTHROPIC_MCP_BETA?.trim();
  if (!model || !beta) {
    return {
      ok: false,
      enabled: true,
      error: "Faltan ANTHROPIC_MODEL y ANTHROPIC_MCP_BETA en el servidor. No se hizo la llamada.",
    };
  }

  const apiKey = await serverCredential(userId, "anthropic");
  if (!apiKey) {
    return { ok: false, enabled: true, error: "Falta tu llave de Anthropic en Mi equipo." };
  }

  const team = await getMyTeam();
  const mcpServers: McpServerParam[] = [];
  for (const role of team?.roles ?? []) {
    const connector = connectorById(role.connectorId);
    if (!connector?.remoto || !connector.mcpUrl) continue;
    const token = await serverCredential(userId, connector.id);
    if (!token) continue;
    mcpServers.push({
      type: "url",
      url: connector.mcpUrl,
      name: connector.id,
      authorization_token: token,
    });
  }

  const body = buildMessagesBody({
    model,
    beta,
    mcpServers,
    system: SYSTEM,
    summary,
  });

  let response: Response;
  try {
    response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": beta,
      },
      body: JSON.stringify(body),
    });
  } catch {
    return { ok: false, enabled: true, error: "No se pudo contactar a Anthropic." };
  }

  if (!response.ok) {
    return { ok: false, enabled: true, error: "Anthropic no aceptó la llamada. Revisa la llave y el header beta." };
  }

  const payload = (await response.json()) as { content?: { type?: string; text?: string }[] };
  const text = (payload.content ?? [])
    .filter((block) => block.type === "text" && block.text)
    .map((block) => block.text)
    .join("\n")
    .slice(0, 4000);

  return {
    ok: true,
    text: redact(text || "El modelo no devolvió texto.", [apiKey, ...mcpServers.map((server) => server.authorization_token)]),
  };
}

function redact(text: string, secrets: string[]): string {
  return secrets.reduce((current, secret) => {
    if (secret.length < 4) return current;
    return current.split(secret).join("[oculto]");
  }, text);
}
