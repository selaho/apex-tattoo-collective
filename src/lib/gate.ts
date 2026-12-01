/** Shared GateKeeper cookie helpers (Edge + Node). */

export const GATE_COOKIE = "cotgi_apex_gate";
const MAX_AGE_SEC = 60 * 60 * 24 * 14; // 14 days

function b64url(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (let i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i]!);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64urlDecode(str: string): ArrayBuffer {
  const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength);
}

async function hmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export function gateCredentials(): { username: string; password: string; secret: string } | null {
  const password = (process.env.GATE_PASSWORD || "").trim();
  if (!password) return null;
  const username = (process.env.GATE_USERNAME || "cotgi").trim() || "cotgi";
  const secret =
    (process.env.GATE_SECRET || "").trim() ||
    `cotgi-apex-gate:${username}:${password}`;
  return { username, password, secret };
}

export function gateEnabled(): boolean {
  return gateCredentials() !== null;
}

export async function createGateToken(username: string, secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SEC;
  const payload = b64url(new TextEncoder().encode(JSON.stringify({ u: username, exp })));
  const key = await hmacKey(secret);
  const sig = b64url(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)));
  return `${payload}.${sig}`;
}

export async function verifyGateToken(
  token: string | undefined | null,
  secret: string,
): Promise<{ username: string } | null> {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const key = await hmacKey(secret);
  const ok = await crypto.subtle.verify(
    "HMAC",
    key,
    b64urlDecode(sig),
    new TextEncoder().encode(payload),
  );
  if (!ok) return null;
  try {
    const raw = new TextDecoder().decode(b64urlDecode(payload));
    const data = JSON.parse(raw) as { u?: string; exp?: number };
    if (!data.u || !data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

export function gateCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE_SEC,
  };
}
