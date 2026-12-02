import { z } from "zod";

const stokSchema = z.object({
  id_produk: z.string(),
  stok_awal: z.number(),
  stok_akhir: z.number(),
  harga_beli: z.number(),
  harga_jual: z.number(),
  avg_qty: z.number(),
  kategori: z.string(),
  nama_produk: z.string(),
  rekomendasi_qty_stok: z.number(),
});

export const StokSchema = z.array(stokSchema);
export type Stok = z.infer<typeof StokSchema>;
