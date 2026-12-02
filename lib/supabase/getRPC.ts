import { createSupabaseClient } from "./client";
import {
  TransactionListSchema,
  TransactionList,
} from "@/app/schemas/transaction.schemas";
import {
  WaktuTransaksiSchema,
  WaktuTransaksi,
} from "@/app/schemas/waktu.transaksi";
import { StokSchema, Stok } from "@/app/schemas/stok.schemas";
import {
  DashboardDataSchema,
  dashboardSchema,
} from "@/app/schemas/dashboard.schemas";

export type FilterRange = "day" | "week" | "month";
const supabase = createSupabaseClient();

/* -------------------------- GET METRIC CARD DATA -------------------------- */

export async function fetchMetric(
  range: FilterRange = "day",
): Promise<DashboardDataSchema> {
  const { data, error } = await supabase.rpc("get_db_summary", {
    filter_range: range,
  });

  if (error) throw new Error(error.message);

  const parsed = dashboardSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(parsed.error.message);
  }

  return parsed.data;
}

/* -------------------------- GET HISTORI TRANSAKSI ------------------------- */

export async function fetchTransaction(
  range: FilterRange = "day",
): Promise<TransactionList> {
  const { data, error } = await supabase.rpc("get_transaction_history", {
    period_filter: range,
  });

  if (error) throw new Error(error.message);

  const parsed = TransactionListSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(parsed.error.message);
  }
  return parsed.data;
}

/* ----------------------------- GET STOK BARANG ---------------------------- */

export async function getStok(): Promise<Stok> {
  const { data, error } = await supabase.rpc("get_stok");
  if (error) {
    throw new Error(error.message);
  }
  const parsed = StokSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(parsed.error.message);
  }
  return parsed.data;
}

/* ----------------------------- CHARTS SECTION ----------------------------- */

/* --------------------------- PROFIT PER KATEGORI -------------------------- */

export type CategoryProfit = {
  category: string;
  total_omzet: number;
  total_profit: number;
};

export async function GetProfitByCategory(): Promise<CategoryProfit[]> {
  const { data, error } = await supabase.rpc("get_profit_by_category");
  if (error) {
    throw new Error(error.message);
  }

  return data as CategoryProfit[];
}

/* ------------------------ WAKTU TRANSAKSI TERPADAT ------------------------ */

export async function GetWaktuTransaksi(): Promise<WaktuTransaksi> {
  const { data, error } = await supabase.rpc("waktutransaksi");
  if (error) throw new Error(error.message);

  const parsed = WaktuTransaksiSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  return parsed.data;
}

/* ------------------------------ DATA REVENUE ------------------------------ */

export type TypeRevenue = {
  bulan: string;
  total_transaksi: number;
};

export async function GetRevenue(): Promise<TypeRevenue[]> {
  const { data, error } = await supabase.rpc("revenue");
  if (error) {
    throw new Error(error.message);
  }

  return data as TypeRevenue[];
}
