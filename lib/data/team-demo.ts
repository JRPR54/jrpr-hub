import { randomUUID } from "crypto";
import {
  canStoreSecret,
  connectorById,
  last4Of,
  roleAllowsConnector,
  validateDraft,
  validateSecret,
} from "@/lib/connectors";
import { openSecret, sealSecret } from "@/lib/data/vault-demo";
import type { TeamRequest, TeamView } from "@/lib/team-types";

interface DemoTeam {
  id: string;
  ownerId: string;
  createdAt: string;
}

interface DemoRole {
  teamId: string;
  ownerId: string;
  roleId: string;
  connectorId: string;
}

interface DemoCredential {
  ownerId: string;
  connectorId: string;
  sealed: string;
  last4: string;
  updatedAt: string;
}

interface DemoDb {
  teams: DemoTeam[];
  roles: DemoRole[];
  credentials: DemoCredential[];
  requests: TeamRequest[];
}

const globalStore = globalThis as unknown as { __jrprTeam?: DemoDb };

function db(): DemoDb {
  if (!globalStore.__jrprTeam) {
    globalStore.__jrprTeam = { teams: [], roles: [], credentials: [], requests: [] };
  }
  return globalStore.__jrprTeam;
}

function ensure(ownerId: string): DemoTeam {
  const store = db();
  const existing = store.teams.find((team) => team.ownerId === ownerId);
  if (existing) return existing;
  const team = { id: randomUUID(), ownerId, createdAt: new Date().toISOString() };
  store.teams.push(team);
  return team;
}

export function demoTeamView(ownerId: string): TeamView {
  const team = ensure(ownerId);
  const store = db();
  return {
    teamId: team.id,
    roles: store.roles
      .filter((role) => role.ownerId === ownerId)
      .map((role) => ({ roleId: role.roleId, connectorId: role.connectorId })),
    credentials: store.credentials
      .filter((item) => item.ownerId === ownerId)
      .map((item) => ({ connectorId: item.connectorId, last4: item.last4, connected: true as const })),
    requests: store.requests
      .filter((item) => item.ownerId === ownerId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 8),
  };
}

export function demoSetRole(
  ownerId: string,
  roleId: string,
  connectorId: string,
): { ok: true } | { ok: false; error: string } {
  if (!roleAllowsConnector(roleId, connectorId)) {
    return { ok: false, error: "Ese conector no corresponde a ese rol." };
  }
  const team = ensure(ownerId);
  const store = db();
  const current = store.roles.find((role) => role.ownerId === ownerId && role.roleId === roleId);
  if (current) current.connectorId = connectorId;
  else store.roles.push({ teamId: team.id, ownerId, roleId, connectorId });
  return { ok: true };
}

export function demoSaveCredential(
  ownerId: string,
  connectorId: string,
  secret: string,
): { ok: true; last4: string } | { ok: false; error: string } {
  if (!canStoreSecret(connectorId) || !connectorById(connectorId)) {
    return { ok: false, error: "Ese conector no guarda un token." };
  }
  const parsed = validateSecret(secret);
  if (!parsed.ok) return parsed;
  const store = db();
  const last4 = last4Of(parsed.value);
  const sealed = sealSecret(parsed.value);
  const current = store.credentials.find((item) => item.ownerId === ownerId && item.connectorId === connectorId);
  if (current) {
    current.sealed = sealed;
    current.last4 = last4;
    current.updatedAt = new Date().toISOString();
  } else {
    store.credentials.push({
      ownerId,
      connectorId,
      sealed,
      last4,
      updatedAt: new Date().toISOString(),
    });
  }
  return { ok: true, last4 };
}

export function demoCreateDraft(
  ownerId: string,
  summary: string,
): { ok: true; request: TeamRequest } | { ok: false; error: string } {
  const parsed = validateDraft(summary);
  if (!parsed.ok) return parsed;
  const team = ensure(ownerId);
  const request: TeamRequest = {
    id: randomUUID(),
    ownerId,
    teamId: team.id,
    summary: parsed.value,
    status: "pendiente",
    createdAt: new Date().toISOString(),
  };
  db().requests.push(request);
  return { ok: true, request };
}

export function demoDecideDraft(
  ownerId: string,
  requestId: string,
  approve: boolean,
  acknowledged: boolean,
): { ok: true } | { ok: false; error: string } {
  const request = db().requests.find((item) => item.id === requestId && item.ownerId === ownerId);
  if (!request) return { ok: false, error: "No encontramos ese borrador." };
  if (request.status !== "pendiente") return { ok: false, error: "Ese envío ya no está pendiente." };
  if (approve && !acknowledged) {
    return { ok: false, error: "Tienes que marcar que apruebas este envío." };
  }
  request.status = approve ? "aprobado" : "rechazado";
  if (approve) request.approvedAt = new Date().toISOString();
  return { ok: true };
}

export function demoApprovedSummary(ownerId: string, requestId: string): string | null {
  const request = db().requests.find((item) => item.id === requestId && item.ownerId === ownerId);
  if (!request || request.status !== "aprobado") return null;
  return request.summary;
}

/** Solo el proceso del servidor, y solo si los agentes están prendidos. */
export function demoOpenCredential(ownerId: string, connectorId: string): string | null {
  const row = db().credentials.find((item) => item.ownerId === ownerId && item.connectorId === connectorId);
  if (!row) return null;
  return openSecret(row.sealed);
}
