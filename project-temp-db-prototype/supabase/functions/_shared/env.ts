// PROJECT-TEMP prototype Edge Function — Supabase-only, preliminary, throwaway project only.

// Fail-closed secrets loader. Names only in repo; values via `supabase secrets set`
// (see ../../SECRETS.md). Never log values.
export function requireEnv(name: string): string {
  const v = Deno.env.get(name);
  if (!v) throw new Error(`missing required secret: ${name}`);
  return v;
}
export function optionalEnv(name: string): string | undefined {
  return Deno.env.get(name) || undefined;
}
