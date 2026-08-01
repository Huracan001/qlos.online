"use server";

import { revalidatePath } from "next/cache";
import { productSchema } from "@/lib/validations/product";
import { createClient } from "@/lib/supabase/server";
import { sanitizeText, slugify } from "@/lib/utils";

export type ProductActionResult = {
  success: boolean;
  message: string;
  id?: string;
};

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, error: "No autenticado" as const, user: null };
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!admin) {
    return { supabase, error: "No autorizado" as const, user: null };
  }

  return { supabase, error: null, user };
}

function parseLanguages(value: string): string[] {
  return value
    .split(",")
    .map((l) => sanitizeText(l))
    .filter(Boolean);
}

export async function createProduct(
  input: unknown
): Promise<ProductActionResult> {
  const auth = await requireAdmin();
  if (auth.error || !auth.user) {
    return { success: false, message: auth.error ?? "Error de autenticación" };
  }

  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.errors[0]?.message ?? "Datos inválidos",
    };
  }

  const data = parsed.data;
  const baseSlug = slugify(data.name);
  const slug = `${baseSlug}-${Date.now().toString(36)}`;

  const { data: product, error } = await auth.supabase
    .from("products")
    .insert({
      name: sanitizeText(data.name),
      slug,
      description: sanitizeText(data.description),
      city_id: data.city_id,
      age: data.age,
      height: sanitizeText(data.height),
      languages: parseLanguages(data.languages),
      price: data.price,
      availability: data.availability,
      featured: data.featured,
      cover_image: data.cover_image || null,
      gallery: data.gallery ?? [],
    })
    .select("id")
    .single();

  if (error) {
    console.error("createProduct", error.message);
    return { success: false, message: "No se pudo crear el producto." };
  }

  revalidatePath("/");
  revalidatePath("/admin/productos");
  return {
    success: true,
    message: "Producto creado correctamente.",
    id: product.id,
  };
}

export async function updateProduct(
  id: string,
  input: unknown
): Promise<ProductActionResult> {
  const auth = await requireAdmin();
  if (auth.error || !auth.user) {
    return { success: false, message: auth.error ?? "Error de autenticación" };
  }

  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.errors[0]?.message ?? "Datos inválidos",
    };
  }

  const data = parsed.data;

  const { error } = await auth.supabase
    .from("products")
    .update({
      name: sanitizeText(data.name),
      description: sanitizeText(data.description),
      city_id: data.city_id,
      age: data.age,
      height: sanitizeText(data.height),
      languages: parseLanguages(data.languages),
      price: data.price,
      availability: data.availability,
      featured: data.featured,
      cover_image: data.cover_image || null,
      gallery: data.gallery ?? [],
    })
    .eq("id", id);

  if (error) {
    console.error("updateProduct", error.message);
    return { success: false, message: "No se pudo actualizar el producto." };
  }

  revalidatePath("/");
  revalidatePath("/admin/productos");
  revalidatePath(`/admin/productos/${id}`);
  return { success: true, message: "Producto actualizado correctamente.", id };
}

export async function deleteProduct(id: string): Promise<ProductActionResult> {
  const auth = await requireAdmin();
  if (auth.error || !auth.user) {
    return { success: false, message: auth.error ?? "Error de autenticación" };
  }

  const { data: product } = await auth.supabase
    .from("products")
    .select("cover_image, gallery")
    .eq("id", id)
    .maybeSingle();

  const { error } = await auth.supabase.from("products").delete().eq("id", id);
  if (error) {
    return { success: false, message: "No se pudo eliminar el producto." };
  }

  if (product) {
    const urls = [
      product.cover_image,
      ...((product.gallery as string[]) ?? []),
    ].filter(Boolean) as string[];

    const paths = urls
      .map((url) => {
        const marker = "/product-images/";
        const idx = url.indexOf(marker);
        if (idx === -1) return null;
        return url.slice(idx + marker.length);
      })
      .filter(Boolean) as string[];

    if (paths.length) {
      await auth.supabase.storage.from("product-images").remove(paths);
    }
  }

  revalidatePath("/");
  revalidatePath("/admin/productos");
  return { success: true, message: "Producto eliminado." };
}
