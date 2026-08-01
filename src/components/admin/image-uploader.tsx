"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { useDropzone } from "react-dropzone";
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Loader2,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  productId?: string;
  images: string[];
  coverImage: string | null;
  onChange: (images: string[], coverImage: string | null) => void;
}

function storagePathFromUrl(url: string) {
  const marker = "/product-images/";
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  return url.slice(idx + marker.length);
}

export function ImageUploader({
  productId,
  images,
  coverImage,
  onChange,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(
    async (accepted: File[]) => {
      if (!accepted.length) return;
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        toast.error("Configura Supabase para subir imágenes");
        return;
      }

      setUploading(true);
      const supabase = createClient();
      const folder = productId || "drafts";
      const uploaded: string[] = [];

      try {
        for (const file of accepted) {
          const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
          const path = `${folder}/${crypto.randomUUID()}.${ext}`;
          const { error } = await supabase.storage
            .from("product-images")
            .upload(path, file, {
              cacheControl: "3600",
              upsert: false,
              contentType: file.type,
            });

          if (error) {
            toast.error(error.message);
            continue;
          }

          const {
            data: { publicUrl },
          } = supabase.storage.from("product-images").getPublicUrl(path);
          uploaded.push(publicUrl);
        }

        if (uploaded.length) {
          const nextImages = [...images, ...uploaded];
          const nextCover = coverImage || uploaded[0];
          onChange(nextImages, nextCover);
          toast.success(
            uploaded.length === 1
              ? "Imagen subida"
              : `${uploaded.length} imágenes subidas`
          );
        }
      } finally {
        setUploading(false);
      }
    },
    [coverImage, images, onChange, productId]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp"] },
    multiple: true,
    disabled: uploading,
  });

  async function removeImage(url: string) {
    const path = storagePathFromUrl(url);
    if (path && process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const supabase = createClient();
      await supabase.storage.from("product-images").remove([path]);
    }
    const next = images.filter((i) => i !== url);
    const nextCover =
      coverImage === url ? next[0] ?? null : coverImage;
    onChange(next, nextCover);
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next, coverImage);
  }

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-10 transition",
          isDragActive
            ? "border-gold bg-gold/10"
            : "border-gold/25 bg-white/[0.02] hover:border-gold/50"
        )}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <Loader2 className="h-8 w-8 animate-spin text-gold" />
        ) : (
          <ImagePlus className="h-8 w-8 text-gold/70" />
        )}
        <p className="mt-3 text-sm text-foreground">
          Arrastra imágenes aquí o haz clic para seleccionar
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          JPG, PNG o WEBP · se guardan automáticamente en Storage
        </p>
      </div>

      {images.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {images.map((url, index) => (
            <li
              key={url}
              className="flex items-center gap-3 rounded-xl border border-border bg-card/60 p-2"
            >
              <div className="relative h-16 w-14 overflow-hidden rounded-lg">
                <Image src={url} alt="" fill className="object-cover" sizes="56px" />
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex flex-wrap gap-1">
                  <Button
                    type="button"
                    size="sm"
                    variant={coverImage === url ? "default" : "outline"}
                    onClick={() => onChange(images, url)}
                  >
                    <Star className="h-3.5 w-3.5" />
                    Portada
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => move(index, 1)}
                    disabled={index === images.length - 1}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeImage(url)}
                  >
                    <Trash2 className="h-4 w-4 text-red-300" />
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
