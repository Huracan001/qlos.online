import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildSalidaAhoraUrl } from "@/lib/whatsapp";

interface SalidaAhoraButtonProps {
  productName: string;
}

export function SalidaAhoraButton({ productName }: SalidaAhoraButtonProps) {
  const href = buildSalidaAhoraUrl(productName);

  return (
    <Button asChild size="xl" variant="outline" className="w-full sm:w-auto min-w-[220px]">
      <a href={href} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="h-4 w-4" />
        Salida ahora
      </a>
    </Button>
  );
}
