// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson, isUuid } from "../_shared/http.ts";
import { requireActor } from "../_shared/auth.ts";
import { userClient, adminClient } from "../_shared/clients.ts";
import { rateLimit } from "../_shared/ratelimit.ts";
// Checkout: idempotency-key required, prices recomputed server-side from DB
// (client prices ignored), kill switches checked in create_reservation RPC.
interface Item { medicine_id: string; qty: number }
Deno.serve(async (req) => {
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  if (!actor.patientId) return err("patient_required", 403);
  const idem = req.headers.get("idempotency-key");
  if (!isUuid(idem)) return err("idempotency_key_required", 400);
  const limited = await rateLimit("checkout", actor.userId, 20, 60);
  if (limited) return limited;
  const body = await readJson<{ items?: Item[]; prescription_id?: string;
    delivery_address?: unknown; payment_method?: string }>(req);
  const items = (body?.items ?? []).filter(i => isUuid(i.medicine_id) && i.qty > 0 && i.qty <= 99);
  if (!items.length) return err("empty_cart", 400);
  const admin = adminClient();
  const requestHash = await sha256(JSON.stringify({ items, p: body?.prescription_id ?? null }));
  const { data: prior } = await admin.from("idempotency_keys").select("*")
    .eq("key", idem).gt("expires_at", new Date().toISOString()).maybeSingle();
  if (prior) {
    if (prior.request_hash !== requestHash) return err("idempotency_conflict", 409);
    if (prior.response) return json(prior.response); // replay: same order, never a second
  }
  // Server-side pricing from catalogue.
  const { data: meds, error: medErr } = await admin.from("medicines")
    .select("id,sale_price_paise,requires_rx,is_active")
    .in("id", items.map(i => i.medicine_id));
  if (medErr || !meds || meds.length !== items.length || meds.some(m => !m.is_active))
    return err("medicine_unavailable", 400);
  const subtotal = items.reduce((s, i) =>
    s + i.qty * (meds.find(m => m.id === i.medicine_id)?.sale_price_paise ?? 0), 0);
  const { data: feeSetting } = await admin.from("app_settings").select("value")
    .eq("key", "delivery_fee_paise").maybeSingle();
  const deliveryFee = Number(feeSetting?.value ?? 0);
  const orderNumber = "CF-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  const { data: order, error: ordErr } = await admin.from("medicine_orders").insert({
    order_number: orderNumber, patient_id: actor.patientId,
    prescription_id: isUuid(body?.prescription_id) ? body.prescription_id : null,
    subtotal_paise: subtotal, delivery_fee_paise: deliveryFee,
    total_paise: subtotal + deliveryFee, delivery_address: body?.delivery_address ?? null,
  }).select().single();
  if (ordErr || !order) return err("order_failed", 500);
  await admin.from("order_items").insert(items.map(i => ({
    order_id: order.id, medicine_id: i.medicine_id, quantity: i.qty,
    unit_price_paise: meds.find(m => m.id === i.medicine_id)?.sale_price_paise ?? 0,
  })));
  // Reservations via RPC as the patient (RLS + kill switches + Rx gate inside).
  const supa = userClient(req);
  for (const i of items) {
    const { error } = await supa.rpc("create_reservation", {
      p_order_id: order.id, p_medicine_id: i.medicine_id, p_qty: i.qty });
    if (error) {
      await admin.from("medicine_orders").update({ status: "cancelled" }).eq("id", order.id);
      return err("reservation_failed", 409, error.message);
    }
  }
  const response = { order_id: order.id, order_number: orderNumber,
    total_paise: order.total_paise, status: order.status };
  await admin.from("idempotency_keys").insert({
    key: idem, user_id: actor.userId, scope: "checkout",
    request_hash: requestHash, response });
  return json(response, 201);
});
async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
