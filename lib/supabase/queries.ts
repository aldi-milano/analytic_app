import { cache } from "react";
import { createSupabaseServer } from "./server";

export const getCurrentProfile = cache(async () => {
  const supabase = await createSupabaseServer();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, company_id, role")
    .eq("id", data.user.id)
    .single();

  if (profileError) return null;

  return { profile, email: data.user.email };
});
