export { cn } from "cn";

export function getErrorMessage(err: unknown): string {
  // 1. Cek jika err adalah objek Error standar JS
  if (err instanceof Error) {
    return err.message;
  }

  // 2. Cek jika err adalah objek dari Supabase yang punya properti 'message'
  if (typeof err === "object" && err !== null && "message" in err) {
    return String(err.message);
  }

  return "Terjadi gangguan sistem yang tidak terduga. Silakan coba beberapa saat lagi.";
}

const getFriendlyErrorMessage = (err: unknown): string => {
  // Simpan detail error asli di console untuk keperluan debugging developer
  console.error("Registration error:", err);

  if (err instanceof Error) {
    const message = err.message.toLowerCase();

    // Kasus A: Internet toko mati atau request putus di tengah jalan
    if (message.includes("failed to fetch") || message.includes("network")) {
      return "Koneksi internet bermasalah. Pastikan perangkat terhubung ke internet lalu coba lagi.";
    }

    // Kasus B: Email sudah pernah dipakai daftar di Supabase Auth
    if (
      message.includes("user already registered") ||
      message.includes("already exists")
    ) {
      return "Email ini sudah terdaftar. Silakan masuk atau gunakan email lain.";
    }

    // Kasus C: Terlalu banyak percobaan daftar dalam waktu singkat (Rate Limit)
    if (message.includes("rate limit")) {
      return "Terlalu banyak percobaan pendaftaran. Tunggu beberapa menit sebelum mencoba lagi.";
    }

    // Fallback aman: cegah pesan teknis database/server mentah tampil ke layar
    return "Pendaftaran gagal diproses. Silakan periksa kembali data Anda dan coba lagi.";
  }

  // Fallback jika yang dilempar di blok catch bukan object Error
  return "Terjadi gangguan sistem yang tidak terduga. Silakan coba beberapa saat lagi.";
};

export function formatTitleCase(text?: string | null) {
  if (!text) return "";
  return text
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
