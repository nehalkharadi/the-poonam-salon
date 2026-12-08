import { createClient } from "@supabase/supabase-js";

/**
 * Returns a server-side Supabase client when environment variables are set.
 * Returns null when Supabase is not configured, allowing the booking route
 * to run cleanly in interactive confirmation mode without crashing.
 */
export function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
