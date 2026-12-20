// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json } from "../_shared/http.ts";
// Liveness only. No version, env, secret, or PHI leakage.
Deno.serve(() => json({ ok: true, service: "project-temp-prototype" }));
