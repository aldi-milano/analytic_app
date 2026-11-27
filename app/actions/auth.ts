"use server";

import { createSupabaseServer } from "@/lib/supabase/server";

export interface LoginFormData {
  email: string;
  password: string;
}

export async function loginAction(formData: LoginFormData) {
  const supabase = await createSupabaseServer();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: formData.email,
    password: formData.password,
  });

  if (error) return { error: error.message };

  return { success: true };
}
