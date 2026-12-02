"use client";

import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginAction, LoginFormData } from "../actions/auth";
import { toast } from "sonner";

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (formdata: LoginFormData) => {
      const res = await loginAction(formdata);
      if (res?.error) throw new Error(res.error);

      return res;
    },
    onSuccess: () => {
      queryClient.clear();
      router.refresh();
      router.push("/dashboard");
    },
    onError: (err: unknown) => {
      toast.error(err instanceof Error ? err.message : "Gagal Login");
    },
  });

  return mutation;
}
