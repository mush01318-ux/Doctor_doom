// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { userClient, adminClient } from "./clients.ts";
import { err } from "./http.ts";

export interface Actor { userId: string; role: string | null; patientId: string | null; }
// Verify JWT via Supabase Auth, then resolve role/patient from DB (never trust claims/body).
export async function requireActor(req: Request): Promise<Actor | Response> {
  const supa = userClient(req);
  const { data: { user }, error } = await supa.auth.getUser();
  if (error || !user) return err("unauthorized", 401);
  const admin = adminClient();
  const [{ data: profile, error: pErr }, { data: staff, error: sErr }, { data: patient, error: ptErr }] = await Promise.all([
    admin.from("users").select("status,deleted_at").eq("id", user.id).maybeSingle(),
    admin.from("staff_members").select("roles(name)").eq("user_id", user.id).eq("is_active", true).maybeSingle(),
    admin.from("patients").select("id").eq("user_id", user.id).is("deleted_at", null).maybeSingle(),
  ]);
  if (pErr || sErr || ptErr || !profile || profile.status !== "active" || profile.deleted_at)
    return err("unauthorized", 401); // suspended/closed/unknown profile: fail closed
  // deno-lint-ignore no-explicit-any
  const role = (staff as any)?.roles?.name ?? null;
  return { userId: user.id, role, patientId: patient?.id ?? null };
}
export function requireRole(actor: Actor, roles: string[]): Response | null {
  return actor.role && roles.includes(actor.role) ? null : err("forbidden", 403);
}
