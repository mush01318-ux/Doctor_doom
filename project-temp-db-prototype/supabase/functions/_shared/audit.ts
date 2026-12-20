// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.
import { adminClient } from "./clients.ts";
// Audit via DB RPC as the acting user (audit_write stamps auth.uid() + role,
// hash-chained). Pass the request-scoped user client, not service-role.
export async function audit(userSupa: any, action: string, entity: string, entityId: string | null) {
  const { error } = await userSupa.rpc("audit_write", {
    p_action: action, p_entity: entity, p_entity_id: entityId,
  });
  if (error) console.error("audit_write failed", action, entity); // no PHI/secrets in logs
}
export async function emit(aggregate: string, id: string, type: string) {
  await adminClient().rpc("outbox_emit", {
    p_aggregate: aggregate, p_aggregate_id: id, p_event_type: type,
    p_payload: { [`${aggregate}_id`]: id },
  });
}
