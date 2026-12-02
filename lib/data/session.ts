import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "jrpr_demo_session";

function secret(): string {
  return process.env.DEMO_SESSION_SECRET || "jrpr-demo-session-not-for-production";
}

export function signDemoSession(userId: string): string {
  const sig = createHmac("sha256", secret()).update(userId).digest("hex");
  return `${userId}.${sig}`;
}

export function readDemoSession(token: string | undefined): string | null {
  if (!token) return null;
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;
  const userId = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = createHmac("sha256", secret()).update(userId).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return userId;
}

export async function getDemoUserId(): Promise<string | null> {
  const jar = await cookies();
  return readDemoSession(jar.get(COOKIE)?.value);
}

export async function setDemoUserId(userId: string): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE, signDemoSession(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearDemoUserId(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}
