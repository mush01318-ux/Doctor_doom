// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson, isUuid, methodGuard, preflight } from "../_shared/http.ts";
import { requireActor } from "../_shared/auth.ts";
import { userClient, adminClient } from "../_shared/clients.ts";
import { rateLimit } from "../_shared/ratelimit.ts";
// Checkout: idempotency-key required, prices recomputed server-side from DB
// (client prices ignored), kill switches checked in create_reservation RPC.
interface Item { medicine_id: string; qty: number }
Deno.serve(async (req) => {
  const pf = preflight(req); if (pf) return pf;
  const mg = methodGuard(req); if (mg) return mg;
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  if (!actor.patientId) return err("patient_required", 403);
  const idem = req.headers.get("idempotency-key");
  if (!isUuid(idem)) return err("idempotency_key_required", 400);
  const limited = await rateLimit("checkout", actor.userId, 20, 60);
  if (limited) return limited;
  const body = await readJson<{ items?: Item[]; prescription_id?: string;
    delivery_address?: unknown; payment_method?: string }>(req);
  if (!Array.isArray(body?.items) || body.items.length > 50) return err("empty_cart", 400);
  const agg = new Map<string, number>();
  for (const i of body.items) {
    if (!isUuid(i?.medicine_id) || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 99)
      return err("bad_item", 400);
    agg.set(i.medicine_id, (agg.get(i.medicine_id) ?? 0) + i.qty);
  }
  const items = [...agg].map(([medicine_id, qty]) => ({ medicine_id, qty }));
  if (!items.length || items.some(i => i.qty > 99)) return err("empty_cart", 400);
  if (body?.payment_method && !["online", "cod"].includes(body.payment_method))
    return err("bad_payment_method", 400);
  if (body?.delivery_address != null &&
      (typeof body.delivery_address !== "object" || JSON.stringify(body.delivery_address).length > 2000))
    return err("bad_address", 400);
  const admin = adminClient();
  const requestHash = await sha256(JSON.stringify({ items, p: body?.prescription_id ?? null,
    a: body?.delivery_address ?? null, m: body?.payment_method ?? "online" }));
  // Claim the key FIRST (unique PK): concurrent duplicates cannot both create
  // orders. Scoped to this user; another user's key is a conflict, never replay.
  await admin.from("idempotency_keys").delete().eq("key", idem)
    .lt("expires_at", new Date().toISOString()); // expired keys are reusable
  const { error: claimErr } = await admin.from("idempotency_keys").insert({
    key: idem, user_id: actor.userId, scope: "checkout", request_hash: requestHash });
  if (claimErr) {
    const { data: prior } = await admin.from("idempotency_keys").select("*")
      .eq("key", idem).gt("expires_at", new Date().toISOString()).maybeSingle();
    if (!prior || prior.user_id !== actor.userId || prior.request_hash !== requestHash)
      return err("idempotency_conflict", 409);
    if (prior.response) return json(prior.response, 200, req); // replay: same order
    return err("checkout_in_progress", 409); // claimed, not finished: retry later
  }
  const releaseClaim = () => admin.from("idempotency_keys").delete().eq("key", idem);
  // Server-side pricing from catalogue.
  const { data: meds, error: medErr } = await admin.from("medicines")
    .select("id,sale_price_paise,requires_rx,is_active")
    .in("id", items.map(i => i.medicine_id));
  if (medErr || !meds || meds.length !== items.length || meds.some(m => !m.is_active)) {
    await releaseClaim(); return err("medicine_unavailable", 400); }
  const subtotal = items.reduce((s, i) =>
    s + i.qty * (meds.find(m => m.id === i.medicine_id)?.sale_price_paise ?? 0), 0);
  const { data: feeSetting } = await admin.from("app_settings").select("value")
    .eq("key", "delivery_fee_paise").maybeSingle();
  const deliveryFee = Number(feeSetting?.value ?? 0);
  if (!Number.isInteger(deliveryFee) || deliveryFee < 0 || deliveryFee > 100000) {
    await releaseClaim(); return err("checkout_unavailable", 503); }
  if (subtotal <= 0 || subtotal > 100_000_00) { await releaseClaim(); return err("bad_total", 400); }
  const orderNumber = "CF-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  const { data: order, error: ordErr } = await admin.from("medicine_orders").insert({
    order_number: orderNumber, patient_id: actor.patientId,
    prescription_id: isUuid(body?.prescription_id) ? body.prescription_id : null,
    subtotal_paise: subtotal, delivery_fee_paise: deliveryFee,
    total_paise: subtotal + deliveryFee, delivery_address: body?.delivery_address ?? null,
  }).select().single();
  if (ordErr || !order) { await releaseClaim(); return err("order_failed", 500); }
  const { error: itemsErr } = await admin.from("order_items").insert(items.map(i => ({
    order_id: order.id, medicine_id: i.medicine_id, quantity: i.qty,
    unit_price_paise: meds.find(m => m.id === i.medicine_id)?.sale_price_paise ?? 0,
  })));
  if (itemsErr) {
    await admin.rpc("cancel_order_release", { p_order_id: order.id, p_reason: "items_failed" });
    await releaseClaim(); return err("order_failed", 500);
  }
  // Reservations via RPC as the patient (RLS + kill switches + Rx gate inside).
  const supa = userClient(req);
  for (const i of items) {
    const { error } = await supa.rpc("create_reservation", {
      p_order_id: order.id, p_medicine_id: i.medicine_id, p_qty: i.qty });
    if (error) {
      // Release any partial reservations + reserved stock, not just cancel row.
      await admin.rpc("cancel_order_release", { p_order_id: order.id, p_reason: "reservation_failed" });
      await releaseClaim();
      return err("reservation_failed", 409); // no DB message leakage
    }
  }
  const response = { order_id: order.id, order_number: orderNumber,
    total_paise: order.total_paise, status: order.status };
  await admin.from("idempotency_keys").update({ response }).eq("key", idem);
  return json(response, 201, req);
});
async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
