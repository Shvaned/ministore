import { z } from "zod";

export const orderItemSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().positive(),
});

export const orderRequestSchema = z.object({
  items: z
    .array(orderItemSchema)
    .min(1, "Cart must contain at least one item."),
});
