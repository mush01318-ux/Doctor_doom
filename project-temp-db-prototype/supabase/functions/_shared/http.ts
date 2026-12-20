// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.
import { optionalEnv } from "./env.ts";
// CORS allowlist only (comma-separated ALLOWED_ORIGINS). No wildcard: these
// endpoints carry auth/PHI. Non-browser clients (app/webhook/cron) unaffected.
export function corsHeaders(req: Request): Record<string,string> {
  const origin = req.headers.get("origin") ?? "";
  const allowed = (optionalEnv("ALLOWED_ORIGINS") ?? "").split(",").map(s=>s.trim()).filter(Boolean);
  return origin && allowed.includes(origin)
    ? { "access-control-allow-origin": origin, "vary": "Origin",
        "access-control-allow-headers": "authorization, content-type, idempotency-key",
        "access-control-allow-methods": "GET, POST, OPTIONS" } : {};
}
export const preflight = (req: Request) => req.method === "OPTIONS"
  ? new Response(null, { status: 204, headers: corsHeaders(req) }) : null;
export const methodGuard = (req: Request, m = "POST") =>
  req.method === m ? null : err("method_not_allowed", 405, undefined, req);
export const json = (body: unknown, status = 200, req?: Request) =>
  new Response(JSON.stringify(body), { status, headers: {
    "content-type": "application/json", "cache-control": "no-store",
    "x-content-type-options": "nosniff", ...(req ? corsHeaders(req) : {}) } });
// Uniform error shape; never leak internals/PHI/secrets/DB messages.
export const err = (code: string, status: number, message = code, req?: Request) =>
  json({ error: { code, message } }, status, req);
const MAX_BODY = 64 * 1024;
export async function readJson<T>(req: Request): Promise<T | null> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_BODY) return null;
  const text = await req.text();
  if (text.length > MAX_BODY) return null;
  try { return JSON.parse(text) as T; } catch { return null; }
}
export const isUuid = (s: unknown): s is string =>
  typeof s === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
export const clientIp = (req: Request) =>
  (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
