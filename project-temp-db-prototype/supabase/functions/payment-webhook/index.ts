// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err } from "../_shared/http.ts";
import { adminClient } from "../_shared/clients.ts";
import { requireEnv } from "../_shared/env.ts";
// Razorpay webhook: verify_jwt=false; authenticity = HMAC signature over raw body.
// Idempotent + replay-safe via confirm_payment_webhook RPC; amount must match DB.
Deno.serve(async (req) => {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const secret = requireEnv("RAZORPAY_WEBHOOK_SECRET");
  if (!await verifyHmac(raw, signature, secret)) return err("bad_signature", 401);
  let event: any; // deno-lint-ignore no-explicit-any
  try { event = JSON.parse(raw); } catch { return err("bad_json", 400); }
  if (event?.event !== "payment.captured") return json({ ok: true, ignored: event?.event ?? null });
  const p = event.payload?.payment?.entity;
  if (!p?.id || typeof p.amount !== "number") return err("bad_payload", 400);
  // TODO(prod): server-to-server fetch payment status from Razorpay before confirm;
  // notes must carry our order_id/appointment_id (set at payment-create time).
  const orderId = p.notes?.order_id ?? null;
  const appointmentId = p.notes?.appointment_id ?? null;
  const { data, error } = await adminClient().rpc("confirm_payment_webhook", {
    p_provider_payment_id: p.id, p_amount_paise: p.amount,
    p_order_id: orderId, p_appointment_id: appointmentId });
  if (error) return err("confirm_failed", 409, error.message);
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
