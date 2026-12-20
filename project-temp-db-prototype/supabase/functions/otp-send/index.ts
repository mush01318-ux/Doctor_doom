// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson, methodGuard, clientIp } from "../_shared/http.ts";
import { requireEnv } from "../_shared/env.ts";
import { rateLimit } from "../_shared/ratelimit.ts";
import { optionalEnv } from "../_shared/env.ts";
// Supabase Auth Send-SMS hook target (verify_jwt=false in config.toml; hook
// payload signed by Supabase; verified below, fail-closed).
// WhatsApp-first, SMS fallback (MSG91 stub). Anti-enumeration: uniform response.
// NEVER log the OTP.
Deno.serve(async (req) => {
  const mg = methodGuard(req); if (mg) return mg;
  // Verify Supabase Send-SMS hook signature (Standard Webhooks) BEFORE sending
  // anything: without this anyone can POST phone+otp and spend clinic messaging
  // budget / phish with clinic sender. Fail closed if secret unset.
  const raw = await req.clone().text();
  if (!await verifyHook(req, raw)) return err("bad_signature", 401);
  const body = await readJson<{ user?: { phone?: string }; sms?: { otp?: string } }>(req);
  const phone = body?.user?.phone ?? "";
  const otp = body?.sms?.otp ?? "";
  if (!/^\+91[6-9]\d{9}$/.test(phone) || !otp) return err("bad_request", 400);
  const limited = await rateLimit("otp_send", phone, 5, 60, req)
    ?? await rateLimit("otp_send_ip", clientIp(req), 30, 60, req);
  if (limited) return limited;
  const sent = await sendWhatsAppOtp(phone, otp).catch(() => false)
    || await sendSmsOtp(phone, otp).catch(() => false);
  // Uniform response regardless of registration/provider outcome detail.
  return json({ ok: true, delivered: sent });
});
async function sendWhatsAppOtp(phone: string, otp: string): Promise<boolean> {
  const token = optionalEnv("WHATSAPP_ACCESS_TOKEN");
  const phoneId = optionalEnv("WHATSAPP_PHONE_NUMBER_ID");
  const template = optionalEnv("WHATSAPP_OTP_TEMPLATE");
  if (!token || !phoneId || !template) return false; // stub: not configured
  const r = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: phone.replace("+", ""),
      type: "template", template: { name: template, language: { code: "en" },
      components: [{ type: "body", parameters: [{ type: "text", text: otp }] },
                   { type: "button", sub_type: "url", index: "0",
                     parameters: [{ type: "text", text: otp }] }] } }),
  });
  return r.ok;
}
async function sendSmsOtp(phone: string, otp: string): Promise<boolean> {
  const key = optionalEnv("MSG91_AUTH_KEY");
  const template = optionalEnv("MSG91_OTP_TEMPLATE_ID");
  if (!key || !template) return false; // stub: not configured
  const r = await fetch("https://control.msg91.com/api/v5/otp", {
    method: "POST",
    headers: { authkey: key, "content-type": "application/json" },
    body: JSON.stringify({ template_id: template, mobile: phone.replace("+", ""), otp }),
  });
  return r.ok;
}

// Standard Webhooks verification: HMAC-SHA256 over `${id}.${timestamp}.${body}`,
// secret format `v1,whsec_<base64>`. 5-minute timestamp tolerance (replay window).
async function verifyHook(req: Request, raw: string): Promise<boolean> {
  let secret: string;
  try { secret = requireEnv("SEND_SMS_HOOK_SECRET"); } catch { return false; }
  const id = req.headers.get("webhook-id") ?? "";
  const ts = req.headers.get("webhook-timestamp") ?? "";
  const sigs = (req.headers.get("webhook-signature") ?? "").split(" ");
  if (!id || !ts || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const b64 = secret.replace(/^v1,/, "").replace(/^whsec_/, "");
  let keyBytes: Uint8Array;
  try { keyBytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); }
  catch { keyBytes = new TextEncoder().encode(secret); }
  const key = await crypto.subtle.importKey("raw", keyBytes,
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key,
    new TextEncoder().encode(`${id}.${ts}.${raw}`));
  const expected = "v1," + btoa(String.fromCharCode(...new Uint8Array(mac)));
  let ok = false;
  for (const sig of sigs) {
    if (sig.length !== expected.length) continue;
    let diff = 0;
    for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
    if (diff === 0) ok = true;
  }
  return ok;
}
