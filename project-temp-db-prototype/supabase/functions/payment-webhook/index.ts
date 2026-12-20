// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, isUuid, methodGuard } from "../_shared/http.ts";
import { optionalEnv } from "../_shared/env.ts";
import { adminClient } from "../_shared/clients.ts";
import { requireEnv } from "../_shared/env.ts";
// Razorpay webhook: verify_jwt=false; authenticity = HMAC signature over raw body.
// Idempotent + replay-safe via confirm_payment_webhook RPC; amount must match DB.
Deno.serve(async (req) => {
  const mg = methodGuard(req); if (mg) return mg;
  const raw = await req.text();
  if (raw.length > 256 * 1024) return err("payload_too_large", 413);
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const secret = requireEnv("RAZORPAY_WEBHOOK_SECRET");
  if (!await verifyHmac(raw, signature, secret)) return err("bad_signature", 401);
  let event: any; // deno-lint-ignore no-explicit-any
  try { event = JSON.parse(raw); } catch { return err("bad_json", 400); }
  if (event?.event !== "payment.captured") return json({ ok: true, ignored: event?.event ?? null });
  const p = event.payload?.payment?.entity;
  if (!p?.id || typeof p.amount !== "number") return err("bad_payload", 400);
  // notes carry our order_id/appointment_id (set at payment-create time).
  const orderId = isUuid(p.notes?.order_id) ? p.notes.order_id : null;
  const appointmentId = isUuid(p.notes?.appointment_id) ? p.notes.appointment_id : null;
  if ((orderId === null) === (appointmentId === null)) return err("bad_payload", 400);
  if (p.currency !== "INR" || !Number.isInteger(p.amount) || p.amount <= 0)
    return err("bad_payload", 400);
  // Server-to-server verification when gateway secret configured (defence in
  // depth beyond HMAC): fetched status/amount must match the webhook claim.
  const keyId = optionalEnv("RAZORPAY_KEY_ID"), keySecret = optionalEnv("RAZORPAY_KEY_SECRET");
  if (keyId && keySecret) {
    const r = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(p.id)}`, {
      headers: { authorization: "Basic " + btoa(`${keyId}:${keySecret}`) } });
    if (!r.ok) return err("verify_failed", 502);
    const fetched = await r.json();
    if (fetched.status !== "captured" || fetched.amount !== p.amount ||
        fetched.currency !== "INR") return err("verify_failed", 409);
  }
  const { data, error } = await adminClient().rpc("confirm_payment_webhook", {
    p_provider_payment_id: p.id, p_amount_paise: p.amount,
    p_order_id: orderId, p_appointment_id: appointmentId });
  if (error) { console.error("confirm_payment_webhook failed"); return err("confirm_failed", 409); }
  return json({ ok: true, payment_id: data });
});
async function verifyHmac(raw: string, signature: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(raw));
  const hex = [...new Uint8Array(mac)].map(b => b.toString(16).padStart(2, "0")).join("");
  if (hex.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0; // constant-time compare
}
