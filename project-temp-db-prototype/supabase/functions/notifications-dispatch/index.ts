// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, methodGuard, constantTimeEqual } from "../_shared/http.ts";
import { requireEnv } from "../_shared/env.ts";
import { adminClient } from "../_shared/clients.ts";
// Outbox consumer (invoke via cron/pg_cron -> HTTP, service-role or shared cron secret).
// Push/WhatsApp text is generic: no PHI, no medicine names, no signed URLs.
Deno.serve(async (req) => {
  const mg = methodGuard(req); if (mg) return mg;
  let cronSecret: string;
  try { cronSecret = requireEnv("CRON_SHARED_SECRET"); }
  catch { return err("unauthorized", 401); } // fail closed: unset secret != open endpoint
  if (!constantTimeEqual(req.headers.get("x-cron-secret") ?? "", cronSecret))
    return err("unauthorized", 401);
  const admin = adminClient();
  // Atomic claim (SKIP LOCKED in RPC): concurrent dispatchers cannot double-send.
  const { data: events, error: claimErr } = await admin.rpc("claim_outbox", { p_limit: 50 });
  if (claimErr) return err("dispatch_failed", 500);
  let sent = 0;
  for (const ev of events ?? []) {
    // Prototype: mark published after (stub) dispatch. Prod: resolve recipient
    // from aggregate id, render template by event_type+language, send, record
    // provider_message_id in notifications, retry with backoff on failure.
    console.log("dispatch", ev.event_type, ev.aggregate); // ids/types only, no PHI
    await admin.from("outbox_events")
      .update({ published_at: new Date().toISOString() }).eq("id", ev.id)
      .not("claimed_at", "is", null);
    sent++;
  }
  return json({ ok: true, dispatched: sent });
});
