// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { createClient } from "jsr:@supabase/supabase-js@2";
import { requireEnv } from "./env.ts";

// User client: anon key + caller's JWT -> RLS applies. Default for all user actions.
export function userClient(req: Request) {
  return createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_ANON_KEY"), {
    global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    auth: { persistSession: false },
  });
}
// Admin client: service-role, BYPASSES RLS. Server-only, narrow uses only
// (webhook confirm, outbox dispatch, snapshot export, profile creation).
// Never expose to app/web, never use for ordinary user reads/writes.
export function adminClient() {
  return createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false },
  });
}
