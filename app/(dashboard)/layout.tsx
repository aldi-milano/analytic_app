import { MobileHeader } from "@/components/shared/mobile_header";
import { MobileNav } from "@/components/shared/mobile_nav";
import { getCurrentProfile } from "@/lib/supabase/queries";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { ReactNode, Suspense } from "react";
import { LoaderIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type UserProfile = NonNullable<
  Awaited<ReturnType<typeof getCurrentProfile>>
>;

async function AuthGuard({ children }: { children: ReactNode }) {
  await connection();
  const currentProfile = await getCurrentProfile();
  if (!currentProfile) redirect("/login");
  return (
    <>
      <MobileHeader user={currentProfile} />
      {children}
      <MobileNav user={currentProfile} />
    </>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center w-full h-screen">
          <LoaderIcon className={cn("size-4 animate-spin")} />
        </div>
      }
    >
      <AuthGuard>
        <div className="flex-1 overflow-x-hidden pb-20">{children}</div>
      </AuthGuard>
    </Suspense>
  );
}
