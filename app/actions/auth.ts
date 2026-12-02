"use server";

import { createSupabaseServer } from "@/lib/supabase/server";
import { createSupabaseClient } from "@/lib/supabase/client";

export interface LoginFormData {
  email: string;
  password: string;
}

export async function loginAction(formData: LoginFormData) {
  const supabase = await createSupabaseServer();

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.email,
    password: formData.password,
  });

  if (error) return { error: error.message };

  return { success: true };
}

export async function signOutAction() {
  const supabase = await createSupabaseServer();

  const { error } = await supabase.auth.signOut();
  if (error) throw new Error("Logout gagal, coba lagi.");
}

export interface signUpTypeData {
  email: string;
  password: string;
  full_name: string;
  company_name: string;
}

export async function signUpAction(payload: signUpTypeData) {
  const supabase = await createSupabaseServer();
  const { data, error } = await supabase.auth.signUp({
    email: payload.email,
    password: payload.password,
    options: {
      data: {
        full_name: payload.full_name,
        company_name: payload.company_name,
      },
    },
  });

  if (error) return { error: error.message };

  return data;
}
