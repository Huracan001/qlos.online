"use server";

import { quoteSchema } from "@/lib/validations/quote";
import { createClient } from "@/lib/supabase/server";
import { sanitizeText } from "@/lib/utils";

export type ActionResult = {
  success: boolean;
  message: string;
};

export async function submitQuoteRequest(
  input: unknown
): Promise<ActionResult> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.errors[0]?.message ?? "Datos inválidos",
    };
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return {
      success: false,
      message: "Supabase no está configurado. Revisa las variables de entorno.",
    };
  }

  const data = parsed.data;
  const supabase = await createClient();

  const since = new Date(Date.now() - 2 * 60 * 1000).toISOString();
  const { count } = await supabase
    .from("quote_requests")
    .select("*", { count: "exact", head: true })
    .eq("whatsapp", sanitizeText(data.whatsapp))
    .eq("product_name", sanitizeText(data.product_name))
    .gte("created_at", since);

  if ((count ?? 0) > 0) {
    return {
      success: false,
      message: "Ya enviaste una solicitud similar hace un momento.",
    };
  }

  const { error } = await supabase.from("quote_requests").insert({
    product_id: data.product_id || null,
    product_name: sanitizeText(data.product_name),
    city: sanitizeText(data.city),
    days: data.days,
    customer_name: sanitizeText(data.customer_name),
    whatsapp: sanitizeText(data.whatsapp),
    comments: data.comments ? sanitizeText(data.comments) : null,
    status: "new",
  });

  if (error) {
    console.error("submitQuoteRequest", error.message);
    return {
      success: false,
      message: "No se pudo enviar la solicitud. Intenta nuevamente.",
    };
  }

  return {
    success: true,
    message: "Solicitud enviada correctamente.",
  };
}
