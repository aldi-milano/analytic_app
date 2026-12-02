import { z } from "zod";

const waktuTransaksiSchema = z.object({
  fill: z.string(),
  total: z.number(),
  waktu: z.string(),
});

export const WaktuTransaksiSchema = z.array(waktuTransaksiSchema);
export type WaktuTransaksi = z.infer<typeof WaktuTransaksiSchema>;
