import { Store } from "lucide-react";
import LiveClock from "@/components/dashboard/clock";
import { DropdownFilter } from "../dashboard/dropdown";
import { Suspense } from "react";
import { DropDownSkeleton } from "./skeletonDropDown";
import { SheetNotification } from "./sheet";
import { UserProfile } from "@/app/(dashboard)/layout";
import { formatTitleCase } from "@/lib/utils";

export function MobileHeader({ user }: { user: UserProfile }) {
  return (
    <header className="sticky top-0 z-30 flex flex-col gap-2 p-4 pb-2 border-b bg-slate-50 px-4 py-3">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold leading-none">
              {formatTitleCase(user.profile.companies.name) || "Toko Saya"}
            </h1>
            <span className="text-[11px] text-muted-foreground">
              {formatTitleCase(user.profile.role)}:{" "}
              {formatTitleCase(user.profile.full_name)}
            </span>
          </div>
        </div>
        <SheetNotification />
      </div>
      <div className="flex items-center justify-between w-full">
        <Suspense fallback={<DropDownSkeleton />}>
          <DropdownFilter />
        </Suspense>
        <LiveClock />
      </div>
    </header>
  );
}
