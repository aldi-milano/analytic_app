"use client";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginAction } from "@/app/actions/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useLoginMutation } from "@/app/hooks/useAuth";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate: login, isPending, error } = useLoginMutation();
  const handleLogin = async (e: React.SubmitEvent) => {
    e.preventDefault();
    login({ email, password });
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="bg-slate-50">
        <CardHeader>
          <CardTitle>Masuk ke akun Anda</CardTitle>
          <CardDescription>Masukan email Anda di bawah ini</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="contoh@gmail.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>
              <Field className="flex flex-col gap-3">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full text-base py-5"
                >
                  {isPending ? "Memproses..." : "Masuk"}
                </Button>
              </Field>
            </FieldGroup>

            <div className="mt-4">
              <FieldDescription className="text-center block text-sm text-muted-foreground">
                Belum punya akun?{" "}
                <a
                  href={"/register"}
                  className="text-sm font-semibold hover:underline"
                >
                  Daftar
                </a>
              </FieldDescription>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// try {
//   const loginData = await loginAction({ email, password });
//   if (loginData?.error) {
//     toast.error(loginData.error);
//     setIsLoading(false);
//     return;
//   }
//   router.push("/dashboard");
//   router.refresh();
// } catch (err: unknown) {
//   if (err instanceof Error) {
//     toast.error(
//       err?.message || "Gagal Login, periksa kembali email dan password",
//     );
//   } else {
//     toast.error("Gagal login, silahkan cek kembali email dan password");
//   }

//   setIsLoading(false);
// }
