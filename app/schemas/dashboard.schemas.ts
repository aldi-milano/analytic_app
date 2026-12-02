import { z } from "zod";

const itemSchema = z.object({
  product_name: z.string(),
  total_qty: z.number(),
});

export const dashboardSchema = z.object({
  omset_kotor: z.number(),
  pengeluaran: z.number(),
  profit_bersih: z.number(),
  total_transaksi_pembelian: z.number(),
  total_transaksi_penjualan: z.number(),
  top_5_barang: z.array(itemSchema),
  top_5_least_barang: z.array(itemSchema),
});

export type DashboardDataSchema = z.infer<typeof dashboardSchema>;
