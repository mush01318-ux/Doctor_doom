// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err } from "../_shared/http.ts";
import { adminClient } from "../_shared/clients.ts";
import { optionalEnv } from "../_shared/env.ts";
// Outbox consumer (invoke via cron/pg_cron -> HTTP, service-role or shared cron secret).
// Push/WhatsApp text is generic: no PHI, no medicine names, no signed URLs.
Deno.serve(async (req) => {
  const cronSecret = optionalEnv("CRON_SHARED_SECRET");
  if (cronSecret && req.headers.get("x-cron-secret") !== cronSecret)
    return err("unauthorized", 401);
  const admin = adminClient();
  const { data: events } = await admin.from("outbox_events").select("*")
    .is("published_at", null).order("created_at").limit(50);
  let sent = 0;
  for (const ev of events ?? []) {
    // Prototype: mark published after (stub) dispatch. Prod: resolve recipient
    // from aggregate id, render template by event_type+language, send, record
    // provider_message_id in notifications, retry with backoff on failure.
    console.log("dispatch", ev.event_type, ev.aggregate); // ids/types only, no PHI
    await admin.from("outbox_events")
      .update({ published_at: new Date().toISOString() }).eq("id", ev.id);
    sent++;
  }
  return json({ ok: true, dispatched: sent });
});
