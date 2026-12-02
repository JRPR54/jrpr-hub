import {
  demoApprovedSummary,
  demoCreateDraft,
  demoDecideDraft,
  demoOpenCredential,
  demoSaveCredential,
  demoSetRole,
  demoTeamView,
} from "@/lib/data/team-demo";
import {
  supabaseCreateDraft,
  supabaseDecideDraft,
  supabaseSaveCredential,
  supabaseSetRole,
  supabaseTeamView,
} from "@/lib/data/team-supabase";
import { getSession } from "@/lib/data";
import { isDemoMode } from "@/lib/mode";
import type { TeamView } from "@/lib/team-types";

async function ownerId(): Promise<string | null> {
  const session = await getSession();
  return session?.id ?? null;
}

export async function getMyTeam(): Promise<TeamView | null> {
  const id = await ownerId();
  if (!id) return null;
  if (isDemoMode()) return demoTeamView(id);
  return supabaseTeamView();
}

export async function setTeamRole(roleId: string, connectorId: string) {
  const id = await ownerId();
  if (!id) return { ok: false as const, error: "Entra a tu cuenta." };
  if (isDemoMode()) return demoSetRole(id, roleId, connectorId);
  return supabaseSetRole(roleId, connectorId);
}

export async function saveTeamCredential(connectorId: string, secret: string) {
  const id = await ownerId();
  if (!id) return { ok: false as const, error: "Entra a tu cuenta." };
  if (isDemoMode()) return demoSaveCredential(id, connectorId, secret);
  return supabaseSaveCredential(connectorId, secret);
}

export async function createTeamDraft(summary: string) {
  const id = await ownerId();
  if (!id) return { ok: false as const, error: "Entra a tu cuenta." };
  if (isDemoMode()) {
    const created = demoCreateDraft(id, summary);
    if (!created.ok) return created;
    return { ok: true as const, id: created.request.id };
  }
  return supabaseCreateDraft(summary);
}

export async function decideTeamDraft(requestId: string, approve: boolean, acknowledged: boolean) {
  const id = await ownerId();
  if (!id) return { ok: false as const, error: "Entra a tu cuenta." };
  if (isDemoMode()) return demoDecideDraft(id, requestId, approve, acknowledged);
  return supabaseDecideDraft(requestId, approve, acknowledged);
}

export async function approvedSummaryFor(userId: string, requestId: string): Promise<string | null> {
  if (isDemoMode()) return demoApprovedSummary(userId, requestId);
  const { createClient } = await import("@supabase/supabase-js");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data } = await admin
    .from("team_publish_requests")
    .select("summary, status, owner_id")
    .eq("id", requestId)
    .maybeSingle();
  if (!data || data.owner_id !== userId || data.status !== "aprobado") return null;
  return data.summary as string;
}

export async function serverCredential(userId: string, connectorId: string): Promise<string | null> {
  if (isDemoMode()) return demoOpenCredential(userId, connectorId);
  const { createClient } = await import("@supabase/supabase-js");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await admin.rpc("read_member_secret", {
    p_owner: userId,
    p_connector: connectorId,
  });
  if (error || typeof data !== "string") return null;
  return data;
}
