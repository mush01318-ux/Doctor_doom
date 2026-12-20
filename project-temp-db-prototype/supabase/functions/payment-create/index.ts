// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson, isUuid, methodGuard, preflight } from "../_shared/http.ts";
import { rateLimit } from "../_shared/ratelimit.ts";
import { requireActor } from "../_shared/auth.ts";
import { adminClient } from "../_shared/clients.ts";
import { requireEnv, optionalEnv } from "../_shared/env.ts";
// Create gateway order (Razorpay stub). Amount from DB order/appointment only.
Deno.serve(async (req) => {
  const pf = preflight(req); if (pf) return pf;
  const mg = methodGuard(req); if (mg) return mg;
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  const limited = await rateLimit("payment_create", actor.userId, 30, 60, req);
  if (limited) return limited;
  const body = await readJson<{ order_id?: string; appointment_id?: string }>(req);
  const admin = adminClient();
  let amount = 0; let receipt = "";
  if (isUuid(body?.order_id)) {
    const { data } = await admin.from("medicine_orders").select("total_paise,patient_id,order_number,status")
      .eq("id", body.order_id).maybeSingle();
    if (!data || data.patient_id !== actor.patientId) return err("not_found", 404);
    if (data.status !== "booked" || data.payment_status !== "pending" ||
        (data.payment_hold_expires_at && new Date(data.payment_hold_expires_at) < new Date()))
      return err("not_payable", 409);
    if (!["placed", "confirmed"].includes(data.status)) return err("not_payable", 409);
    amount = data.total_paise; receipt = data.order_number;
  } else if (isUuid(body?.appointment_id)) {
    const { data } = await admin.from("appointments")
      .select("patient_id,status,payment_status,payment_hold_expires_at,doctors(consultation_fee_paise)")
      .eq("id", body.appointment_id).maybeSingle();
    // deno-lint-ignore no-explicit-any
    if (!data || data.patient_id !== actor.patientId) return err("not_found", 404);
    if (data.status !== "booked" || data.payment_status !== "pending" ||
        (data.payment_hold_expires_at && new Date(data.payment_hold_expires_at) < new Date()))
      return err("not_payable", 409);
    // deno-lint-ignore no-explicit-any
    amount = (data as any).doctors?.consultation_fee_paise ?? 0; receipt = body.appointment_id;
  } else return err("bad_request", 400);
  if (amount <= 0) return err("nothing_to_pay", 400);
  const keyId = requireEnv("RAZORPAY_KEY_ID");
  const keySecret = optionalEnv("RAZORPAY_KEY_SECRET");
  if (!keySecret) {
    if (optionalEnv("ALLOW_PAYMENT_STUB") !== "true") return err("gateway_unavailable", 503);
    return json({ stub: true, amount_paise: amount, receipt }, 200, req);
  }
  const r = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { authorization: "Basic " + btoa(`${keyId}:${keySecret}`),
      "content-type": "application/json" },
    body: JSON.stringify({ amount, currency: "INR", receipt,
      notes: isUuid(body?.order_id) ? { order_id: body.order_id }
                                     : { appointment_id: body?.appointment_id } }),
  });
  if (!r.ok) return err("gateway_error", 502);
  const gw = await r.json();
  return json({ gateway_order_id: gw.id, amount_paise: amount, key_id: keyId });
});
