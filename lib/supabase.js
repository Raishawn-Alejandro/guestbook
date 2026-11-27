// This file creates ONE connection to your Supabase project
// that the rest of the app can reuse.
import { createClient } from "@supabase/supabase-js";

// These two values come from your .env.local file.
// The NEXT_PUBLIC_ prefix lets Next.js use them in the browser.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase settings. Create a .env.local file (see .env.local.example) and restart `npm run dev`."
  );
}

// The anon key is safe to use in the browser because your
// Row Level Security rules decide what visitors are allowed to do.
// Never put the service_role key here.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
