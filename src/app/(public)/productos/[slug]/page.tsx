import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductGallery } from "@/components/public/product-gallery";
import { QuoteModal } from "@/components/public/quote-modal";
import { SalidaAhoraButton } from "@/components/public/salida-ahora-button";
import { Badge } from "@/components/ui/badge";
import { getProductBySlug } from "@/lib/data/products";
import { AVAILABILITY_OPTIONS } from "@/lib/constants/cities";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Perfil no encontrado" };
  }

  const description =
    product.description.slice(0, 160) ||
    `${product.name} en ${product.city?.name ?? "Bolivia"}`;

  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} · QLOS`,
      description,
      images: product.cover_image ? [{ url: product.cover_image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: product.cover_image ? [product.cover_image] : undefined,
    },
  };
}

function availabilityLabel(value: string) {
  return (
    AVAILABILITY_OPTIONS.find((o) => o.value === value)?.label ?? value
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const images = [
    ...(product.cover_image ? [product.cover_image] : []),
    ...(product.gallery ?? []).filter((url) => url !== product.cover_image),
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 md:px-8 md:pt-32">
      <Link
        href="/#catalogo"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-gold-soft"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al catálogo
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={images} name={product.name} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
            {product.city?.name}
          </p>
          <h1 className="font-display mt-3 text-4xl md:text-5xl lg:text-6xl">
            {product.name}
          </h1>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="outline">{product.age} años</Badge>
            <Badge variant="outline">{product.height}</Badge>
            <Badge
              variant={
                product.availability === "available"
                  ? "success"
                  : product.availability === "busy"
                    ? "warning"
                    : "secondary"
              }
            >
              {availabilityLabel(product.availability)}
            </Badge>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-gold/60">
                Descripción
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            </div>

            <div className="grid gap-4 rounded-2xl border border-gold/15 bg-white/[0.02] p-5 sm:grid-cols-2">
              <Info label="Ciudad" value={product.city?.name ?? "—"} />
              <Info label="Edad" value={`${product.age} años`} />
              <Info label="Altura" value={product.height} />
              <Info
                label="Idiomas"
                value={product.languages?.join(", ") || "—"}
              />
              <Info
                label="Disponibilidad"
                value={availabilityLabel(product.availability)}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <SalidaAhoraButton productName={product.name} />
            <QuoteModal
              productId={product.id}
              productName={product.name}
              cityName={product.city?.name ?? ""}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-sm text-foreground">{value}</p>
    </div>
  );
}
