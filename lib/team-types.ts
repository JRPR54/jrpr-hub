export type PublishStatus = "pendiente" | "aprobado" | "rechazado";

export interface TeamRoleChoice {
  roleId: string;
  connectorId: string;
}

export interface CredentialStatus {
  connectorId: string;
  last4: string;
  connected: true;
}

export interface TeamRequest {
  id: string;
  ownerId: string;
  teamId: string;
  summary: string;
  status: PublishStatus;
  createdAt: string;
  approvedAt?: string;
}

export interface TeamView {
  teamId: string;
  roles: TeamRoleChoice[];
  credentials: CredentialStatus[];
  requests: TeamRequest[];
}
