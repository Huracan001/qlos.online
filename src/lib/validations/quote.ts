import { z } from "zod";

export const quoteSchema = z.object({
  product_id: z.string().uuid().optional().nullable(),
  product_name: z.string().min(1, "Producto requerido").max(200),
  city: z.string().min(1, "Ciudad requerida").max(100),
  days: z.enum(["1", "2", "3", "4", "5", "6", "7", "more_than_7"], {
    required_error: "Selecciona los días",
  }),
  customer_name: z
    .string()
    .min(2, "Nombre muy corto")
    .max(120, "Nombre muy largo"),
  whatsapp: z
    .string()
    .min(8, "WhatsApp inválido")
    .max(20, "WhatsApp inválido")
    .regex(/^[+\d\s()-]+$/, "Solo números y símbolos de teléfono"),
  comments: z.string().max(1000).optional().or(z.literal("")),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
