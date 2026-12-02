import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from "crypto";

function demoKey(): Buffer {
  const secret = process.env.DEMO_SESSION_SECRET || "jrpr-demo-session-not-for-production";
  return scryptSync(secret, "jrpr-equipo-demo-vault", 32);
}

/** Cifrado solo para el modo demostración. En Supabase esto lo hace Vault. */
export function sealSecret(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", demoKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64");
}

export function openSecret(payload: string): string {
  const raw = Buffer.from(payload, "base64");
  const iv = raw.subarray(0, 12);
  const tag = raw.subarray(12, 28);
  const encrypted = raw.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", demoKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}

export function agentsEnabled(): boolean {
  return process.env.JRPR_TEAM_AGENTS_ENABLED === "true";
}
