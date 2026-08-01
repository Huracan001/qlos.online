import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import type { ProductWithCity } from "@/types/database";

export default async function AdminProductsPage() {
  let products: ProductWithCity[] = [];

  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("products")
        .select("*, city:cities(*)")
        .order("created_at", { ascending: false });
      products = (data as ProductWithCity[]) ?? [];
    } catch {
      products = [];
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
            Catálogo
          </p>
          <h1 className="font-display mt-2 text-4xl">Productos</h1>
        </div>
        <Button asChild>
          <Link href="/admin/productos/nuevo">Añadir producto</Link>
        </Button>
      </div>

      {products.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gold/20 px-6 py-16 text-center">
          <p className="font-display text-2xl text-gold-soft/80">
            Sin productos aún
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Crea el primero para poblar el catálogo.
          </p>
          <Button asChild className="mt-6">
            <Link href="/admin/productos/nuevo">Crear producto</Link>
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-white/[0.03] text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Perfil</th>
                <th className="px-4 py-3 font-medium">Ciudad</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Destacada</th>
                <th className="px-4 py-3 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-border/70">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-10 overflow-hidden rounded-lg bg-muted">
                        {product.cover_image ? (
                          <Image
                            src={product.cover_image}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        ) : null}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {product.age} · {product.height}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{product.city?.name ?? "—"}</td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary">{product.availability}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    {product.featured ? (
                      <Badge>Sí</Badge>
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/admin/productos/${product.id}`}>
                          Editar
                        </Link>
                      </Button>
                      <DeleteProductButton
                        id={product.id}
                        name={product.name}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
