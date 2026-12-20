// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
// Uniform error shape; never leak internals/PHI/secrets in messages.
export const err = (code: string, status: number, message = code) =>
  json({ error: { code, message } }, status);
export async function readJson<T>(req: Request): Promise<T | null> {
  try { return await req.json() as T; } catch { return null; }
}
export const isUuid = (s: unknown): s is string =>
  typeof s === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
