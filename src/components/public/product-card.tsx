"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { ProductWithCity } from "@/types/database";

interface ProductCardProps {
  product: ProductWithCity;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const reduce = useReducedMotion();
  const image = product.cover_image || product.gallery?.[0] || null;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <Link href={`/productos/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/5 bg-charcoal shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-b from-muted to-ink">
              <span className="font-display text-4xl tracking-[0.3em] text-gold/30">
                QLOS
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="font-display text-2xl text-foreground">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-gold-soft/80">
              {product.city?.name ?? "—"}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {product.age} años · {product.height}
            </p>
          </div>
        </div>
      </Link>
      <div className="mt-4">
        <Button asChild variant="outline" className="w-full">
          <Link href={`/productos/${product.slug}`}>Ver perfil</Link>
        </Button>
      </div>
    </motion.article>
  );
}
