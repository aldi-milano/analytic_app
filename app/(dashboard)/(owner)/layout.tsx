import { getCurrentProfile } from "@/lib/supabase/queries";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { Suspense } from "react";
import { LoaderIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { connection } from "next/server";

async function AuthGuard({ children }: { children: ReactNode }) {
  await connection();
  const currentProfile = await getCurrentProfile();
  if (!currentProfile) redirect("/login");

  const { profile } = currentProfile;
  if (profile.role !== "owner") redirect("/cashier");

  return <>{children} </>;
}

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense>
        <AuthGuard>{children}</AuthGuard>
      </Suspense>
    </>
  );
}
