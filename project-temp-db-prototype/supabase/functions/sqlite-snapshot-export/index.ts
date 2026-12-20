// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

import { json, err } from "../_shared/http.ts";
import { requireActor, requireRole } from "../_shared/auth.ts";
import { adminClient } from "../_shared/clients.ts";
// Timestamped operational-core export for local SQLite snapshot (read-only fallback).
// Admin/owner only in prototype; prod: dedicated read-only sync role + signed download,
// encrypted file (SQLCipher key never leaves clinic), atomic swap on clinic side.
const VIEWS = ["sync_appointments", "sync_audit_2day", "sync_inventory_availability"] as const; // extend per draft §8/17
Deno.serve(async (req) => {
  const actor = await requireActor(req);
  if (actor instanceof Response) return actor;
  const denied = requireRole(actor, ["admin", "owner"]);
  if (denied) return denied;
  const admin = adminClient();
  const sourceSnapshotAt = new Date().toISOString();
  const tables: Record<string, unknown[]> = {};
  const counts: Record<string, number> = {};
  for (const v of VIEWS) {
    const { data, error } = await admin.from(v).select("*").limit(10000);
    if (error) return err("export_failed", 500, v);
    tables[v] = data ?? []; counts[v] = data?.length ?? 0;
  }
  const checksum = await sha256(JSON.stringify(tables));
  return json({ sync_meta: { last_synced_at: new Date().toISOString(),
    source_snapshot_at: sourceSnapshotAt, row_counts: counts, checksum,
    audit_retention_days: 2 }, tables });
});
async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
