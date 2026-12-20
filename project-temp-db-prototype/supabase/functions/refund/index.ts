// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson, isUuid, methodGuard, preflight } from "../_shared/http.ts";
import { rateLimit } from "../_shared/ratelimit.ts";
import { requireActor, requireRole } from "../_shared/auth.ts";
import { userClient } from "../_shared/clients.ts";
import { audit } from "../_shared/audit.ts";
// Refund request: pharmacist/admin/owner only; DB caps at captured amount and
// routes >threshold to 'requested' for approval. Gateway refund call is a stub
// until RAZORPAY_KEY_SECRET is set; refund only to source instrument (gateway-side).
Deno.serve(async (req) => {
  const pf = preflight(req); if (pf) return pf;
  const mg = methodGuard(req); if (mg) return mg;
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  const denied = requireRole(actor, ["pharmacist", "admin", "owner"]);
  if (denied) return denied;
  const body = await readJson<{ payment_id?: string; amount_paise?: number; reason?: string }>(req);
  const limited = await rateLimit("refund", actor.userId, 30, 60, req);
  if (limited) return limited;
  if (!isUuid(body?.payment_id) || !Number.isInteger(body.amount_paise) ||
      (body.amount_paise as number) <= 0 || (body.amount_paise as number) > 100_000_00 ||
      (body.reason != null && (typeof body.reason !== "string" || body.reason.length > 500)))
    return err("bad_request", 400);
  const { data, error } = await userClient(req).rpc("process_refund", {
    p_payment_id: body.payment_id, p_amount_paise: body.amount_paise,
    p_reason: body.reason ?? null });
  if (error) return err("refund_failed", 409);
  await audit(userClient(req), "refund.requested", "payment", body.payment_id);
  return json({ refund_id: data, note: "gateway execution stub; see SECRETS.md" }, 201);
});
