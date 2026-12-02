import { z } from "zod";

export const transactionItemSchema = z.object({
  qty: z.number(),
  amount: z.number(),
  product_name: z.string(),
  transaction_log: z.string(),
});

export const transactionSchema = z.object({
  items: z.array(transactionItemSchema),
  transaction_id: z.string(),
  payment_method: z.string(),
  cashier_shift: z.string(),
  timestamp: z.string(),
  total: z.number(),
});

export const TransactionListSchema = z.array(transactionSchema);
export type TransactionList = z.infer<typeof TransactionListSchema>;
