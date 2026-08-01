import { ProductCard } from "@/components/public/product-card";
import type { ProductWithCity } from "@/types/database";

interface ProductGridProps {
  products: ProductWithCity[];
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  emptyMessage = "No hay perfiles disponibles en esta ciudad por ahora.",
}: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="rounded-3xl border border-dashed border-gold/20 bg-white/[0.02] px-6 py-16 text-center">
        <p className="font-display text-2xl text-gold-soft/80">Próximamente</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
