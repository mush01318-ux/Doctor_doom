// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err, readJson } from "../_shared/http.ts";
import { rateLimit } from "../_shared/ratelimit.ts";
import { optionalEnv } from "../_shared/env.ts";
// Supabase Auth Send-SMS hook target (verify_jwt=false in config.toml; hook
// payload is signed by Supabase — verify SEND_SMS_HOOK_SECRET signature in prod).
// WhatsApp-first, SMS fallback (MSG91 stub). Anti-enumeration: uniform response.
// NEVER log the OTP.
Deno.serve(async (req) => {
  const body = await readJson<{ user?: { phone?: string }; sms?: { otp?: string } }>(req);
  const phone = body?.user?.phone ?? "";
  const otp = body?.sms?.otp ?? "";
  if (!/^\+91[6-9]\d{9}$/.test(phone) || !otp) return err("bad_request", 400);
  const limited = await rateLimit("otp_send", phone, 5, 60);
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
