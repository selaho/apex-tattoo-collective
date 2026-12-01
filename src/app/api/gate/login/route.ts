import { NextResponse } from "next/server";
import {
  GATE_COOKIE,
  createGateToken,
  gateCookieOptions,
  gateCredentials,
} from "@/lib/gate";

export async function POST(request: Request) {
  const creds = gateCredentials();
  if (!creds) {
    return NextResponse.json(
      { detail: "Gate is not configured. Set GATE_PASSWORD (and optionally GATE_USERNAME, GATE_SECRET) on the host." },
      { status: 503 },
    );
  }

  let body: { username?: string; password?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON." }, { status: 400 });
  }

  const username = (body.username || "").trim();
  const password = body.password || "";
  if (
    username.toLowerCase() !== creds.username.toLowerCase() ||
    password !== creds.password
  ) {
    return NextResponse.json({ detail: "Invalid username or password." }, { status: 401 });
  }

  const token = await createGateToken(username, creds.secret);
  const res = NextResponse.json({ ok: true, username });
  res.cookies.set(GATE_COOKIE, token, gateCookieOptions());
  return res;
}
