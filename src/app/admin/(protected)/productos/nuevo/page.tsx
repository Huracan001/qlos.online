import { ProductForm } from "@/components/admin/product-form";
import { getCities } from "@/lib/data/products";

export default async function NewProductPage() {
  const cities = await getCities();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
          Catálogo
        </p>
        <h1 className="font-display mt-2 text-4xl">Nuevo producto</h1>
      </div>
      <ProductForm cities={cities} />
    </div>
  );
}
