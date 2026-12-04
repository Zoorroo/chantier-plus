import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv, supabaseSecretKey } from "./env";

/** Server-only client. Bypasses RLS. Used for the unguessable share-token lookup. */
export function createAdminClient() {
  const { url } = supabaseEnv();
  return createClient(url, supabaseSecretKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
