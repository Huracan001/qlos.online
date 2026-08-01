"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-gold/10 bg-ink/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-8">
        <Link
          href="/"
          className="font-display text-2xl tracking-[0.35em] text-gold-soft md:text-3xl"
        >
          QLOS
        </Link>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <a
            href="#catalogo"
            className="transition-colors hover:text-gold-soft"
          >
            Catálogo
          </a>
          <a
            href="#destacadas"
            className="hidden transition-colors hover:text-gold-soft sm:inline"
          >
            Destacadas
          </a>
        </nav>
      </div>
    </header>
  );
}
