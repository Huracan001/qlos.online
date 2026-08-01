"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { City } from "@/types/database";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CityFilterProps {
  cities: City[];
}

export function CityFilter({ cities }: CityFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("ciudad") ?? "todas";

  function onChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "todas") {
      params.delete("ciudad");
    } else {
      params.set("ciudad", value);
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}#catalogo` : "/#catalogo", { scroll: false });
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
          Filtrar
        </p>
        <h2 className="font-display mt-1 text-3xl text-foreground md:text-4xl">
          Por ciudad
        </h2>
      </div>
      <div className="w-full sm:w-72">
        <Select value={current} onValueChange={onChange}>
          <SelectTrigger aria-label="Filtrar por ciudad">
            <SelectValue placeholder="Todas las ciudades" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas las ciudades</SelectItem>
            {cities.map((city) => (
              <SelectItem key={city.id} value={city.slug}>
                {city.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
