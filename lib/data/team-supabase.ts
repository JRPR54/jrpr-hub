import { canStoreSecret, connectorById, roleAllowsConnector, validateDraft, validateSecret } from "@/lib/connectors";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { PublishStatus, TeamView } from "@/lib/team-types";

interface StateRow {
  team_id: string;
  roles: { roleId: string; connectorId: string }[] | null;
  credentials: { connectorId: string; last4: string }[] | null;
  requests: {
    id: string;
    summary: string;
    status: PublishStatus;
    createdAt: string;
    approvedAt?: string;
  }[] | null;
}

function fail(error: { message?: string } | null, fallback: string): { ok: false; error: string } {
  const text = error?.message ?? "";
  if (text && /[áéíóúñ]/i.test(text) && text.length < 240 && !/secret|key|token/i.test(text)) {
    return { ok: false, error: text };
  }
  return { ok: false, error: fallback };
}

async function client() {
  return createSupabaseServer();
}

export async function supabaseTeamView(): Promise<TeamView | null> {
  const supabase = await client();
  const { data, error } = await supabase.rpc("my_team_state");
  if (error || !data) return null;
  const row = (typeof data === "string" ? JSON.parse(data) : data) as StateRow;
  return {
    teamId: row.team_id,
    roles: row.roles ?? [],
    credentials: (row.credentials ?? []).map((item) => ({
      connectorId: item.connectorId,
      last4: item.last4,
      connected: true as const,
    })),
    requests: (row.requests ?? []).map((item) => ({
      id: item.id,
      ownerId: "",
      teamId: row.team_id,
      summary: item.summary,
      status: item.status,
      createdAt: item.createdAt,
      approvedAt: item.approvedAt,
    })),
  };
}

export async function supabaseSetRole(roleId: string, connectorId: string) {
  if (!roleAllowsConnector(roleId, connectorId)) {
    return { ok: false as const, error: "Ese conector no corresponde a ese rol." };
  }
  const supabase = await client();
  const { error } = await supabase.rpc("set_team_role", { p_role: roleId, p_connector: connectorId });
  if (error) return fail(error, "No se pudo guardar el rol.");
  return { ok: true as const };
}

export async function supabaseSaveCredential(connectorId: string, secret: string) {
  if (!canStoreSecret(connectorId) || !connectorById(connectorId)) {
    return { ok: false as const, error: "Ese conector no guarda un token." };
  }
  const parsed = validateSecret(secret);
  if (!parsed.ok) return parsed;
  const supabase = await client();
  const { data, error } = await supabase.rpc("save_member_credential", {
    p_connector: connectorId,
    p_secret: parsed.value,
  });
  if (error) return fail(error, "No se pudo guardar la credencial.");
  return { ok: true as const, last4: String(data ?? "").slice(-4) };
}

export async function supabaseCreateDraft(summary: string) {
  const parsed = validateDraft(summary);
  if (!parsed.ok) return parsed;
  const supabase = await client();
  const { data, error } = await supabase.rpc("create_publish_request", { p_summary: parsed.value });
  if (error || !data) return fail(error, "No se pudo guardar el borrador.");
  return { ok: true as const, id: String(data) };
}

export async function supabaseDecideDraft(requestId: string, approve: boolean, acknowledged: boolean) {
  const supabase = await client();
  const { error } = await supabase.rpc("decide_publish_request", {
    p_id: requestId,
    p_approve: approve,
    p_ack: acknowledged,
  });
  if (error) return fail(error, "No se pudo actualizar el envío.");
  return { ok: true as const };
}
