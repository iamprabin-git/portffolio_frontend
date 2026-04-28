import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null | undefined;

/**
 * Server-side Supabase client. `createClient()` only accepts JWT keys (`eyJ…`), not `sb_publishable_…`.
 * Order: service_role (server-only) → anon JWT.
 */
function resolveSupabaseKey(): string | undefined {
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (service) {
    return service;
  }
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (anon) {
    return anon;
  }
  const pub = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY?.trim();
  if (pub?.startsWith("sb_publishable_")) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[supabase] sb_publishable_* keys are not valid for @supabase/supabase-js. Add NEXT_PUBLIC_SUPABASE_ANON_KEY (JWT, starts with eyJ) or SUPABASE_SERVICE_ROLE_KEY from Supabase → Project Settings → API. Falling back to DATABASE_URL (pg) if set.",
      );
    }
    return undefined;
  }
  return pub || undefined;
}

export function tryGetSupabaseAdmin(): SupabaseClient | null {
  if (cached !== undefined) {
    return cached;
  }
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL)?.trim();
  const key = resolveSupabaseKey();
  if (!url || !key) {
    cached = null;
    return null;
  }
  if (process.env.NODE_ENV === "development" && !key.startsWith("eyJ")) {
    console.warn(
      "[supabase] Expected a JWT API key (starts with eyJ). Use Project Settings → API: anon public or service_role. Keys named sb_publishable_* are not valid for @supabase/supabase-js.",
    );
  }
  cached = createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
  return cached;
}

export function getSupabaseAdmin(): SupabaseClient {
  const client = tryGetSupabaseAdmin();
  if (!client) {
    throw new Error(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and a JWT key: SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY (eyJ…) from Project Settings → API. Or set DATABASE_URL for direct Postgres.",
    );
  }
  return client;
}
