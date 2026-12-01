import { NextResponse } from "next/server";
import { GATE_COOKIE } from "@/lib/gate";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(GATE_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
