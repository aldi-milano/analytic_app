"use  client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { LogOut } from "lucide-react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { logOut } from "@/lib/services/auth";

export function AlertLogout() {
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    setIsLoading(true);

    // Membungkus eksekusi server action agar UI tidak freeze
    startTransition(async () => {
      try {
        await logOut();
        router.push("/login");
        router.refresh();
      } catch (err) {
        alert(err);
      } finally {
        setIsLoading(false);
      }
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <LogOut className="h-5 w-5 border-none" />
        {/* <span>Logout</span> */}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Apakah yakin akan keluar?</AlertDialogTitle>
          <AlertDialogDescription>
            Sesi Anda akan berakhir. Anda harus masuk kembali untuk mengakses
            akun ini.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction onClick={handleLogout} disabled={isLoading}>
            {isLoading ? "Memproses..." : "Lanjutkan"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
