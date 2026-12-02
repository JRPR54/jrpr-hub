export interface McpServerParam {
  type: "url";
  url: string;
  name: string;
  authorization_token: string;
}

export interface AgentCallPlan {
  model: string;
  beta: string;
  mcpServers: McpServerParam[];
  system: string;
  summary: string;
}

export const SYSTEM = [
  "Eres un asistente de JRPR Hub para un miembro que ya aprobó este borrador.",
  "Contenido educativo, no asesoría financiera.",
  "No des señales de compra o venta, ni precios objetivo, ni promesas de ganancia.",
  "No publiques en redes si el borrador no lo pide con estas palabras exactas: publicar ahora.",
].join(" ");

/** Cuerpo de la API de Messages. No lo devuelvas al navegador: trae tokens. */
export function buildMessagesBody(plan: AgentCallPlan): Record<string, unknown> {
  return {
    model: plan.model,
    max_tokens: 800,
    system: plan.system,
    mcp_servers: plan.mcpServers,
    messages: [{ role: "user", content: plan.summary }],
  };
}

export function describeServers(servers: McpServerParam[]): { name: string; url: string }[] {
  return servers.map((server) => ({ name: server.name, url: server.url }));
}
