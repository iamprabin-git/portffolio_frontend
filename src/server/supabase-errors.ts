import "server-only";

/** PostgREST / Supabase errors are plain objects; the dev overlay often shows `Object`. */
export function formatSupabaseError(err: unknown): string {
  if (err == null) {
    return "unknown error";
  }
  if (typeof err === "object" && err !== null) {
    const r = err as Record<string, unknown>;
    const msg = typeof r.message === "string" ? r.message : "";
    const code = typeof r.code === "string" ? r.code : "";
    const details = typeof r.details === "string" ? r.details : "";
    const hint = typeof r.hint === "string" ? r.hint : "";
    const parts = [msg, code && `[${code}]`, details, hint].filter(Boolean);
    if (parts.length > 0) {
      return parts.join(" | ");
    }
  }
  if (err instanceof Error) {
    return err.message;
  }
  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}
