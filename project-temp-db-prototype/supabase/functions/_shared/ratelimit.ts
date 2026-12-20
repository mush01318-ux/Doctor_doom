// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { adminClient } from "./clients.ts";
import { err } from "./http.ts";
// Prototype rate limit backed by abuse_events counts. Production: move to
// gateway/Upstash-style limiter; keep these caps as defence in depth.
export async function rateLimit(kind: string, key: string, max: number, windowMin: number) {
  const admin = adminClient();
  const since = new Date(Date.now() - windowMin * 60_000).toISOString();
  const { count } = await admin.from("abuse_events").select("id", { count: "exact", head: true })
    .eq("kind", kind).eq("device_id", key).gte("created_at", since);
  if ((count ?? 0) >= max) return err("rate_limited", 429);
  await admin.from("abuse_events").insert({ kind, device_id: key });
  return null;
}
