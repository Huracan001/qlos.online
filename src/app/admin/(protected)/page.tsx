import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
  let stats = [
    { label: "Productos", value: 0 },
    { label: "Destacadas", value: 0 },
    { label: "Cotizaciones", value: 0 },
    { label: "Nuevas", value: 0 },
  ];

  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const supabase = await createClient();
      const [products, featured, quotes, newQuotes] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase
          .from("products")
          .select("*", { count: "exact", head: true })
          .eq("featured", true),
        supabase
          .from("quote_requests")
          .select("*", { count: "exact", head: true }),
        supabase
          .from("quote_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "new"),
      ]);

      stats = [
        { label: "Productos", value: products.count ?? 0 },
        { label: "Destacadas", value: featured.count ?? 0 },
        { label: "Cotizaciones", value: quotes.count ?? 0 },
        { label: "Nuevas", value: newQuotes.count ?? 0 },
      ];
    } catch {
      // Keep zero stats when Supabase is unavailable
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
            Admin
          </p>
          <h1 className="font-display mt-2 text-4xl">Dashboard</h1>
        </div>
        <Button asChild>
          <Link href="/admin/productos/nuevo">Nuevo producto</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-gold/15 bg-card/70">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-normal text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-display text-4xl text-gold-soft">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
