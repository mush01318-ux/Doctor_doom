// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.
import { adminClient } from "./clients.ts";
import { err } from "./http.ts";
// DB-backed atomic limiter (rate_limit_hit RPC, advisory lock): in-memory
// limits are ineffective across serverless instances. Keys are hashed in DB
// (phone/IP are PII). Fails CLOSED on limiter error for abuse-sensitive kinds.
export async function rateLimit(kind: string, key: string, max: number, windowMin: number, req?: Request) {
  const { data, error } = await adminClient().rpc("rate_limit_hit", {
    p_kind: kind, p_key: key, p_max: max, p_window_minutes: windowMin });
  if (error) { console.error("rate_limit_hit failed", kind); return err("rate_limited", 429, undefined, req); }
  return data === true ? null : err("rate_limited", 429, undefined, req);
}
