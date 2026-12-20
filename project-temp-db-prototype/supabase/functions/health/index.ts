// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.
import { json, methodGuard } from "../_shared/http.ts";
// Liveness only. No version, env, secret, or PHI leakage.
Deno.serve((req) => methodGuard(req, "GET") ?? json({ ok: true, service: "project-temp-prototype" }, 200, req));
