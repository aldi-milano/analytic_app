import { cache } from "react";
import { createSupabaseServer } from "./server";
import { createSupabaseClient } from "./client";

export interface ProfileSchema {
  id: string;
  company_id: string;
  full_name: string;
  role: "owner" | "cashier";
  companies: {
    name: string;
  };
  created_at: string;
  email: string | undefined;
}

export const getCurrentProfile = cache(async () => {
  const supabase = await createSupabaseServer();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, company_id, role, created_at, companies(name)")
    .eq("id", data.user.id)
    .single();

  if (profileError) return null;

  return { profile, email: data.user.email };
});

export async function getUserProfile() {
  const supabase = createSupabaseClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, company_id, role")
    .eq("id", data.user.id)
    .single();

  if (profileError || !profile) return null;

  return { profile, email: data.user.email || null };
}
