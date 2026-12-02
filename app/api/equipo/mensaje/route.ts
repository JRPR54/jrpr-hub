import { NextResponse } from "next/server";
import { getSession } from "@/lib/data";
import { runTeamAgent } from "@/lib/team-agent";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Entra a tu cuenta." }, { status: 401 });
  }

  let requestId = "";
  try {
    const body = (await request.json()) as { requestId?: unknown };
    if (typeof body.requestId === "string") requestId = body.requestId;
  } catch {
    requestId = "";
  }

  const result = await runTeamAgent(session.id, requestId);
  const status = result.ok ? 200 : result.enabled === false ? 403 : 400;
  return NextResponse.json(
    result.ok ? { ok: true, text: result.text } : { ok: false, error: result.error, enabled: result.enabled },
    { status },
  );
}
