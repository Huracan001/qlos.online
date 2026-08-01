"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { productSchema, type ProductFormValues } from "@/lib/validations/product";
import { createProduct, updateProduct } from "@/lib/actions/products";
import type { City, ProductWithCity } from "@/types/database";
import { AVAILABILITY_OPTIONS } from "@/lib/constants/cities";
import { ImageUploader } from "@/components/admin/image-uploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProductFormProps {
  cities: City[];
  product?: ProductWithCity | null;
}

export function ProductForm({ cities, product }: ProductFormProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [images, setImages] = useState<string[]>(
    product
      ? [
          ...(product.cover_image ? [product.cover_image] : []),
          ...(product.gallery ?? []).filter((u) => u !== product.cover_image),
        ]
      : []
  );
  const [coverImage, setCoverImage] = useState<string | null>(
    product?.cover_image ?? null
  );

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as never,
    defaultValues: {
      name: product?.name ?? "",
      description: product?.description ?? "",
      city_id: product?.city_id ?? cities[0]?.id ?? "",
      age: product?.age ?? 21,
      height: product?.height ?? "",
      languages: product?.languages?.join(", ") ?? "Español",
      price: Number(product?.price ?? 0),
      availability: product?.availability ?? "available",
      featured: product?.featured ?? false,
      cover_image: product?.cover_image ?? "",
      gallery: product?.gallery ?? [],
    },
  });

  function onImagesChange(nextImages: string[], nextCover: string | null) {
    setImages(nextImages);
    setCoverImage(nextCover);
    form.setValue("gallery", nextImages);
    form.setValue("cover_image", nextCover ?? "");
  }

  function onSubmit(values: ProductFormValues) {
    const payload = {
      ...values,
      cover_image: coverImage || "",
      gallery: images,
    };

    startTransition(async () => {
      const result = product
        ? await updateProduct(product.id, payload)
        : await createProduct(payload);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      router.push("/admin/productos");
      router.refresh();
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" {...form.register("name")} />
            {form.formState.errors.name && (
              <p className="text-xs text-red-300">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              className="min-h-[160px]"
              {...form.register("description")}
            />
          </div>

          <div className="space-y-2">
            <Label>Ciudad</Label>
            <Select
              value={form.watch("city_id")}
              onValueChange={(v) => form.setValue("city_id", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona ciudad" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city.id} value={city.id}>
                    {city.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Edad</Label>
              <Input id="age" type="number" {...form.register("age")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height">Altura</Label>
              <Input
                id="height"
                placeholder="1.70 m"
                {...form.register("height")}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="languages">Idiomas</Label>
            <Input
              id="languages"
              placeholder="Español, Inglés"
              {...form.register("languages")}
            />
            <p className="text-xs text-muted-foreground">
              Separa con comas
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Precio (interno)</Label>
              <Input id="price" type="number" step="0.01" {...form.register("price")} />
            </div>
            <div className="space-y-2">
              <Label>Disponibilidad</Label>
              <Select
                value={form.watch("availability")}
                onValueChange={(v) =>
                  form.setValue(
                    "availability",
                    v as ProductFormValues["availability"]
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {AVAILABILITY_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
            <div>
              <p className="text-sm text-foreground">Destacada</p>
              <p className="text-xs text-muted-foreground">
                Aparece en la sección Destacadas
              </p>
            </div>
            <Switch
              checked={form.watch("featured")}
              onCheckedChange={(v) => form.setValue("featured", v)}
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label>Imágenes</Label>
          <ImageUploader
            productId={product?.id}
            images={images}
            coverImage={coverImage}
            onChange={onImagesChange}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Guardando…" : "Guardar"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/productos")}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
