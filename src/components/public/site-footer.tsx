import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-gold/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 text-center md:flex-row md:text-left md:px-8">
        <div>
          <p className="font-display text-2xl tracking-[0.35em] text-gold-soft">
            QLOS
          </p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Experiencias exclusivas con total discreción.
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} QLOS. Todos los derechos reservados.</p>
          <Link
            href="/admin/login"
            className="mt-2 inline-block text-xs text-muted-foreground/60 transition hover:text-gold/70"
          >
            Acceso
          </Link>
        </div>
      </div>
    </footer>
  );
}
