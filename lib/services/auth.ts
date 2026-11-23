import { useMutation } from "@tanstack/react-query";
import { createSupabaseClient } from "../supabase/client";

const supabase = createSupabaseClient();

export async function loginUser(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error("Email atau password salah");

  return data;
}

export async function logOut() {
  const { error } = await supabase.auth.signOut();

  if (error) throw new Error("Logout gagal, Coba lagi.");
}

interface RegisterTypeData {
  email: string;
  password: string;
  full_name: string;
  company_name: string;
}

export async function registerUser(payload: RegisterTypeData) {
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

  if (error) throw error;

  return data;
}
