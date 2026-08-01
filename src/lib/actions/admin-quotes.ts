"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { QuoteStatus } from "@/types/database";

export async function updateQuoteStatus(id: string, status: QuoteStatus) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, message: "No autenticado" };
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!admin) {
    return { success: false, message: "No autorizado" };
  }

  const { error } = await supabase
    .from("quote_requests")
    .update({ status })
    .eq("id", id);

  if (error) {
    return { success: false, message: "No se pudo actualizar el estado" };
  }

  revalidatePath("/admin/cotizaciones");
  revalidatePath("/admin");
  return { success: true, message: "Estado actualizado" };
}
