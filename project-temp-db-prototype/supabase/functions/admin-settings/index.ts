// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson, methodGuard, preflight } from "../_shared/http.ts";
import { rateLimit } from "../_shared/ratelimit.ts";
import { requireActor, requireRole } from "../_shared/auth.ts";
import { adminClient } from "../_shared/clients.ts";
import { audit } from "../_shared/audit.ts";
// Owner-only settings/toggle changes (kill switches, payment toggle), audited.
// Allowlist keys; values typed; no arbitrary key creation from client.
const ALLOWED: Record<string, "bool" | [number, number]> = {
  pharmacy_enabled: "bool", checkout_freeze: "bool", cod_enabled: "bool",
  consultation_online_payment_enabled: "bool", payment_hold_minutes: [1, 120],
  max_active_reservations: [1, 50], delivery_fee_paise: [0, 100000],
  help_agent_enabled: "bool", daily_activity_enabled: "bool",
};
Deno.serve(async (req) => {
  const pf = preflight(req); if (pf) return pf;
  const mg = methodGuard(req); if (mg) return mg;
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  const denied = requireRole(actor, ["owner"]);
  if (denied) return denied;
  const body = await readJson<{ key?: string; value?: unknown }>(req);
  if (!body?.key || !(body.key in ALLOWED)) return err("key_not_allowed", 400);
  const limited = await rateLimit("admin_settings", actor.userId, 60, 60, req);
  if (limited) return limited;
  const type = ALLOWED[body.key];
  if (type === "bool" && typeof body.value !== "boolean") return err("bad_value", 400);
  if (Array.isArray(type) && !(typeof body.value === "number" && Number.isInteger(body.value) &&
      body.value >= type[0] && body.value <= type[1])) return err("bad_value", 400);
  const { data: updated, error } = await adminClient().from("app_settings")
    .update({ value: body.value, updated_by: actor.userId, updated_at: new Date().toISOString() })
    .eq("key", body.key).select("key").maybeSingle();
  if (error || !updated) return err("update_failed", 500); // unknown key row != silent ok
  const { userClient } = await import("../_shared/clients.ts");
  await audit(userClient(req), `settings.${body.key}`, "app_settings", null);
  return json({ ok: true, key: body.key, value: body.value });
});
