// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson } from "../_shared/http.ts";
import { requireActor, requireRole } from "../_shared/auth.ts";
import { adminClient } from "../_shared/clients.ts";
import { audit } from "../_shared/audit.ts";
// Owner-only settings/toggle changes (kill switches, payment toggle), audited.
// Allowlist keys; values typed; no arbitrary key creation from client.
const ALLOWED: Record<string, "bool" | "int"> = {
  pharmacy_enabled: "bool", checkout_freeze: "bool", cod_enabled: "bool",
  consultation_online_payment_enabled: "bool", payment_hold_minutes: "int",
  max_active_reservations: "int", delivery_fee_paise: "int",
};
Deno.serve(async (req) => {
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  const denied = requireRole(actor, ["owner"]);
  if (denied) return denied;
  const body = await readJson<{ key?: string; value?: unknown }>(req);
  if (!body?.key || !(body.key in ALLOWED)) return err("key_not_allowed", 400);
  const type = ALLOWED[body.key];
  if (type === "bool" && typeof body.value !== "boolean") return err("bad_value", 400);
  if (type === "int" && !(typeof body.value === "number" && Number.isInteger(body.value) && body.value >= 0))
    return err("bad_value", 400);
  const { error } = await adminClient().from("app_settings")
    .update({ value: String(body.value), updated_at: new Date().toISOString() })
    .eq("key", body.key);
  if (error) return err("update_failed", 500);
  const { userClient } = await import("../_shared/clients.ts");
  await audit(userClient(req), `settings.${body.key}`, "app_settings", null);
  return json({ ok: true, key: body.key, value: body.value });
});
