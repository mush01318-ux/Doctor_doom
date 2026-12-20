// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson, isUuid } from "../_shared/http.ts";
import { requireActor } from "../_shared/auth.ts";
import { adminClient } from "../_shared/clients.ts";
import { requireEnv, optionalEnv } from "../_shared/env.ts";
// Create gateway order (Razorpay stub). Amount from DB order/appointment only.
Deno.serve(async (req) => {
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  const body = await readJson<{ order_id?: string; appointment_id?: string }>(req);
  const admin = adminClient();
  let amount = 0; let receipt = "";
  if (isUuid(body?.order_id)) {
    const { data } = await admin.from("medicine_orders").select("total_paise,patient_id,order_number")
      .eq("id", body.order_id).maybeSingle();
    if (!data || data.patient_id !== actor.patientId) return err("not_found", 404);
    amount = data.total_paise; receipt = data.order_number;
  } else if (isUuid(body?.appointment_id)) {
    const { data } = await admin.from("appointments")
      .select("patient_id,doctors(consultation_fee_paise)")
      .eq("id", body.appointment_id).maybeSingle();
    // deno-lint-ignore no-explicit-any
    if (!data || data.patient_id !== actor.patientId) return err("not_found", 404);
    // deno-lint-ignore no-explicit-any
    amount = (data as any).doctors?.consultation_fee_paise ?? 0; receipt = body.appointment_id;
  } else return err("bad_request", 400);
  if (amount <= 0) return err("nothing_to_pay", 400);
  const keyId = requireEnv("RAZORPAY_KEY_ID");
  const keySecret = optionalEnv("RAZORPAY_KEY_SECRET");
  if (!keySecret) return json({ stub: true, amount_paise: amount, receipt,
    note: "RAZORPAY_KEY_SECRET not set; gateway order not created" });
  const r = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { authorization: "Basic " + btoa(`${keyId}:${keySecret}`),
      "content-type": "application/json" },
    body: JSON.stringify({ amount, currency: "INR", receipt }),
  });
  if (!r.ok) return err("gateway_error", 502);
  const gw = await r.json();
  return json({ gateway_order_id: gw.id, amount_paise: amount, key_id: keyId });
});
