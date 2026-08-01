import { Suspense } from "react";
import { Hero } from "@/components/public/hero";
import { CityFilter } from "@/components/public/city-filter";
import { ProductGrid } from "@/components/public/product-grid";
import {
  getCities,
  getFeaturedProducts,
  getProducts,
} from "@/lib/data/products";

interface HomeProps {
  searchParams: Promise<{ ciudad?: string }>;
}

export default async function HomePage({ searchParams }: HomeProps) {
  const params = await searchParams;
  const citySlug = params.ciudad ?? null;

  const [cities, featured, products] = await Promise.all([
    getCities(),
    getFeaturedProducts(),
    getProducts(citySlug),
  ]);

  return (
    <>
      <Hero />

      {featured.length > 0 && (
        <section
          id="destacadas"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:px-8"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
            Selección
          </p>
          <h2 className="font-display mt-2 text-3xl md:text-5xl">
            Destacadas
          </h2>
          <div className="mt-10">
            <ProductGrid products={featured} />
          </div>
        </section>
      )}

      <section
        id="catalogo"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24 md:px-8"
      >
        <Suspense
          fallback={
            <div className="h-20 animate-pulse rounded-2xl bg-white/5" />
          }
        >
          <CityFilter cities={cities} />
        </Suspense>
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </section>
    </>
  );
}
