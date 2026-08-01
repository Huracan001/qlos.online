import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-5xl tracking-[0.35em] text-gold-soft">
        QLOS
      </p>
      <h1 className="font-display mt-8 text-3xl md:text-4xl">
        Página no encontrada
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        El perfil o la página que buscas no existe o ya no está disponible.
      </p>
      <Button asChild className="mt-8" size="lg">
        <Link href="/">Volver al inicio</Link>
      </Button>
    </div>
  );
}
