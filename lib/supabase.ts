import { createClient } from "@supabase/supabase-js";

// Server-only client. The service role key bypasses RLS, so it must never
// reach the browser: it is only read from env vars on the server.
export function supabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Lipsesc SUPABASE_URL sau SUPABASE_SERVICE_ROLE_KEY");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
