import { format } from "date-fns";
import { es } from "date-fns/locale";
import { createClient } from "@/lib/supabase/server";
import { QuoteStatusSelect } from "@/components/admin/quote-status-select";
import { QUOTE_DAYS } from "@/lib/constants/cities";
import type { QuoteRequest } from "@/types/database";

function daysLabel(value: string) {
  return QUOTE_DAYS.find((d) => d.value === value)?.label ?? value;
}

export default async function AdminQuotesPage() {
  let quotes: QuoteRequest[] = [];

  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("quote_requests")
        .select("*")
        .order("created_at", { ascending: false });
      quotes = (data as QuoteRequest[]) ?? [];
    } catch {
      quotes = [];
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
          Solicitudes
        </p>
        <h1 className="font-display mt-2 text-4xl">Cotizaciones</h1>
      </div>

      {quotes.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gold/20 px-6 py-16 text-center">
          <p className="font-display text-2xl text-gold-soft/80">
            Sin cotizaciones
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Las solicitudes del sitio aparecerán aquí.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead className="bg-white/[0.03] text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Cliente</th>
                <th className="px-4 py-3 font-medium">WhatsApp</th>
                <th className="px-4 py-3 font-medium">Producto</th>
                <th className="px-4 py-3 font-medium">Ciudad</th>
                <th className="px-4 py-3 font-medium">Días</th>
                <th className="px-4 py-3 font-medium">Comentarios</th>
                <th className="px-4 py-3 font-medium">Fecha</th>
                <th className="px-4 py-3 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((quote) => (
                <tr key={quote.id} className="border-t border-border/70 align-top">
                  <td className="px-4 py-3 font-medium">{quote.customer_name}</td>
                  <td className="px-4 py-3">
                    <a
                      href={`https://wa.me/${quote.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gold-soft hover:underline"
                    >
                      {quote.whatsapp}
                    </a>
                  </td>
                  <td className="px-4 py-3">{quote.product_name}</td>
                  <td className="px-4 py-3">{quote.city}</td>
                  <td className="px-4 py-3">{daysLabel(quote.days)}</td>
                  <td className="max-w-[220px] px-4 py-3 text-muted-foreground">
                    {quote.comments || "—"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                    {format(new Date(quote.created_at), "dd MMM yyyy HH:mm", {
                      locale: es,
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <QuoteStatusSelect id={quote.id} status={quote.status} />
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
