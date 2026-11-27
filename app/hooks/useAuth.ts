"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginAction, LoginFormData } from "../actions/auth";

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (formdata: LoginFormData) => {
      const res = await loginAction(formdata);
      if (res?.error) throw new Error(res.error);
    },
    onSuccess: () => {
      queryClient.clear();
      router.refresh();
      router.push("/dashboard");
    },
    onError: (err: unknown) => {
      alert(err instanceof Error ? err.message : "Gagal Login");
    },
  });

  return mutation;
}
