import { createBrowserClient } from "@supabase/ssr";
import { Database } from "@/types/database.types";

export function createSupabaseClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_PROJECT_ID!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
