import * as z from "zod";

const productSchema = z.object({
  name: z
    .string({ error: "product name is required" })
    .trim()
    .min(3, { error: "Name must contain more than 3 letter" })
    .max(50),

  brand: z.string().trim().optional(),

  category: z.string().min(1, "Product category cannot be empty"),

  price: z.string().min(0).max(99999999),

  stock: z.number().int().min(0).optional(),

  description: z.string().trim().optional(),

  imageUrls: z.array(z.string().url()).default([]).optional(),
});

export default productSchema;
