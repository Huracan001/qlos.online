import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { getCities, getProductById } from "@/lib/data/products";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const [cities, product] = await Promise.all([
    getCities(),
    getProductById(id),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
          Catálogo
        </p>
        <h1 className="font-display mt-2 text-4xl">Editar producto</h1>
      </div>
      <ProductForm cities={cities} product={product} />
    </div>
  );
}
