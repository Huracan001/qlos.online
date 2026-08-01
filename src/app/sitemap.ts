import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const entries: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return entries;
  }

  try {
    const supabase = await createClient();
    const { data } = await supabase.from("products").select("slug, updated_at");

    for (const product of data ?? []) {
      entries.push({
        url: `${siteUrl}/productos/${product.slug}`,
        lastModified: product.updated_at
          ? new Date(product.updated_at)
          : new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } catch {
    // Sitemap still returns home when Supabase is unavailable
  }

  return entries;
}
