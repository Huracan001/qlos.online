import { createClient } from "@/lib/supabase/server";
import type { City, ProductWithCity } from "@/types/database";

export async function getCities(): Promise<City[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cities")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    console.error("getCities", error.message);
    return [];
  }
  return data ?? [];
}

export async function getProducts(citySlug?: string | null): Promise<ProductWithCity[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];

  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select("*, city:cities(*)")
    .order("created_at", { ascending: false });

  if (citySlug && citySlug !== "todas") {
    const { data: city } = await supabase
      .from("cities")
      .select("id")
      .eq("slug", citySlug)
      .maybeSingle();

    if (city) {
      query = query.eq("city_id", city.id);
    } else {
      return [];
    }
  }

  const { data, error } = await query;
  if (error) {
    console.error("getProducts", error.message);
    return [];
  }
  return (data as ProductWithCity[]) ?? [];
}

export async function getFeaturedProducts(): Promise<ProductWithCity[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, city:cities(*)")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(6);

  if (error) {
    console.error("getFeaturedProducts", error.message);
    return [];
  }
  return (data as ProductWithCity[]) ?? [];
}

export async function getProductBySlug(
  slug: string
): Promise<ProductWithCity | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, city:cities(*)")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("getProductBySlug", error.message);
    return null;
  }
  return data as ProductWithCity | null;
}

export async function getProductById(id: string): Promise<ProductWithCity | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, city:cities(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getProductById", error.message);
    return null;
  }
  return data as ProductWithCity | null;
}
