import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Nombre requerido").max(120),
  description: z.string().min(10, "Descripción muy corta").max(5000),
  city_id: z.string().uuid("Selecciona una ciudad"),
  age: z.coerce.number().int().min(18, "Edad mínima 18").max(99),
  height: z.string().min(1, "Altura requerida").max(20),
  languages: z.string().min(1, "Idiomas requeridos").max(200),
  price: z.coerce.number().min(0, "Precio inválido"),
  availability: z.enum(["available", "busy", "unavailable"]),
  featured: z.boolean(),
  cover_image: z.union([z.string().url(), z.literal(""), z.null()]),
  gallery: z.array(z.string().url()),
});

export type ProductFormValues = z.infer<typeof productSchema>;

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
