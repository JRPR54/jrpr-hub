"use server";

import { createTeamDraft, decideTeamDraft, saveTeamCredential, setTeamRole } from "@/lib/data/team";

export async function setTeamRoleAction(roleId: string, connectorId: string) {
  return setTeamRole(roleId, connectorId);
}

export async function saveTeamCredentialAction(connectorId: string, secret: string) {
  return saveTeamCredential(connectorId, secret);
}

export async function createTeamDraftAction(summary: string) {
  return createTeamDraft(summary);
}

export async function decideTeamDraftAction(requestId: string, approve: boolean, acknowledged: boolean) {
  return decideTeamDraft(requestId, approve, acknowledged);
}
