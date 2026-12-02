import catalog from "@/data/conectores.json";

export type RiskLevel = "bajo" | "medio" | "alto";

export interface TeamRole {
  id: string;
  nombre: string;
  descripcion: string;
}

export interface Connector {
  id: string;
  rol: string;
  nombre: string;
  github: string;
  riesgo: RiskLevel;
  gratis: boolean;
  notaGratis: string;
  credencial: string;
  guardaSecreto: boolean;
  remoto: boolean;
  mcpUrl: string | null;
  esLlave: boolean;
  fase: string | null;
  voces?: string[];
  idioma?: string;
  redes?: string[];
}

export interface ConnectorCatalog {
  nota: string;
  roles: TeamRole[];
  conectores: Connector[];
}

export function getCatalog(): ConnectorCatalog {
  return catalog as ConnectorCatalog;
}

export function connectorsForRole(roleId: string): Connector[] {
  return getCatalog().conectores.filter((item) => item.rol === roleId && !item.esLlave);
}

export function connectorById(id: string): Connector | undefined {
  return getCatalog().conectores.find((item) => item.id === id);
}

export function roleAllowsConnector(roleId: string, connectorId: string): boolean {
  const connector = connectorById(connectorId);
  return Boolean(connector && !connector.esLlave && connector.rol === roleId);
}

export function canStoreSecret(connectorId: string): boolean {
  const connector = connectorById(connectorId);
  return Boolean(connector?.guardaSecreto);
}

export const PUBLISH_ROLES = ["publicacion", "automatizacion"] as const;

export function last4Of(secret: string): string {
  const clean = secret.trim();
  return clean.slice(-4);
}

export function validateSecret(secret: string): { ok: true; value: string } | { ok: false; error: string } {
  const value = secret.trim();
  if (value.length < 8 || value.length > 500) {
    return { ok: false, error: "La credencial necesita entre 8 y 500 caracteres." };
  }
  if (/[\r\n]/.test(value)) {
    return { ok: false, error: "La credencial va en una sola línea." };
  }
  return { ok: true, value };
}

export function validateDraft(summary: string): { ok: true; value: string } | { ok: false; error: string } {
  const value = summary.trim().replace(/\s+/g, " ");
  if (value.length < 12 || value.length > 800) {
    return { ok: false, error: "El borrador va de 12 a 800 caracteres. Describe el contenido educativo, sin una señal." };
  }
  return { ok: true, value };
}
