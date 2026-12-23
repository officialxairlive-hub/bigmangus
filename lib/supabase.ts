import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase client.
 *
 * There is deliberately NO fallback here.
 *
 * The previous version defaulted to a hardcoded project
 * (`https://qaktgrvijbsphdvhaydd.supabase.co`) with `"YOUR_ANON_KEY_HERE"` as
 * the anon key. That is worse than having no client at all: any import would
 * silently produce a working-looking client pointed at a project this business
 * may not control, authenticated with a literal placeholder. A misconfigured
 * backend should fail loudly and locally, never quietly talk to someone else's
 * database.
 *
 * Set both variables in `.env.local` to enable it:
 *   NEXT_PUBLIC_SUPABASE_URL=...
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
 *
 * Until then `supabaseConfigured` is false and `supabase` is null, so a caller
 * has to decide what to do instead of getting a broken client back.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured: boolean = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;
