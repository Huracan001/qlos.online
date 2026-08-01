"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { quoteSchema, type QuoteFormValues } from "@/lib/validations/quote";
import { submitQuoteRequest } from "@/lib/actions/quotes";
import { QUOTE_DAYS } from "@/lib/constants/cities";

interface QuoteModalProps {
  productId: string;
  productName: string;
  cityName: string;
  triggerLabel?: string;
}

export function QuoteModal({
  productId,
  productName,
  cityName,
  triggerLabel = "Cotizar viaje",
}: QuoteModalProps) {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      product_id: productId,
      product_name: productName,
      city: cityName,
      days: "1",
      customer_name: "",
      whatsapp: "",
      comments: "",
    },
  });

  function onSubmit(values: QuoteFormValues) {
    setServerError(null);
    startTransition(async () => {
      const result = await submitQuoteRequest(values);
      if (result.success) {
        setSuccess(true);
        form.reset({
          product_id: productId,
          product_name: productName,
          city: cityName,
          days: "1",
          customer_name: "",
          whatsapp: "",
          comments: "",
        });
      } else {
        setServerError(result.message);
      }
    });
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setTimeout(() => {
        setSuccess(false);
        setServerError(null);
      }, 200);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="xl" className="w-full sm:w-auto min-w-[220px]">
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {success ? (
          <div className="flex flex-col items-center py-10 text-center">
            <CheckCircle2 className="mb-4 h-12 w-12 text-gold" />
            <DialogTitle className="sr-only">Éxito</DialogTitle>
            <p className="font-display text-2xl text-gold-soft">
              Solicitud enviada correctamente.
            </p>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Nos pondremos en contacto contigo a la brevedad.
            </p>
            <Button
              className="mt-8"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Cerrar
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Cotizar viaje</DialogTitle>
              <DialogDescription>
                Completa los datos y te contactaremos por WhatsApp.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-2 space-y-4"
            >
              <div className="space-y-2">
                <Label>Perfil seleccionado</Label>
                <Input value={productName} readOnly className="opacity-80" />
              </div>

              <div className="space-y-2">
                <Label>Ciudad</Label>
                <Input
                  {...form.register("city")}
                  defaultValue={cityName}
                />
                {form.formState.errors.city && (
                  <p className="text-xs text-red-300">
                    {form.formState.errors.city.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>¿Cuántos días?</Label>
                <Select
                  value={form.watch("days")}
                  onValueChange={(v) =>
                    form.setValue("days", v as QuoteFormValues["days"], {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    {QUOTE_DAYS.map((d) => (
                      <SelectItem key={d.value} value={d.value}>
                        {d.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer_name">Nombre</Label>
                <Input
                  id="customer_name"
                  placeholder="Tu nombre"
                  {...form.register("customer_name")}
                />
                {form.formState.errors.customer_name && (
                  <p className="text-xs text-red-300">
                    {form.formState.errors.customer_name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp">WhatsApp</Label>
                <Input
                  id="whatsapp"
                  placeholder="+591 7xxxxxxx"
                  {...form.register("whatsapp")}
                />
                {form.formState.errors.whatsapp && (
                  <p className="text-xs text-red-300">
                    {form.formState.errors.whatsapp.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="comments">Comentarios adicionales</Label>
                <Textarea
                  id="comments"
                  placeholder="Detalles opcionales…"
                  {...form.register("comments")}
                />
              </div>

              {serverError && (
                <p className="text-sm text-red-300">{serverError}</p>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={pending}>
                {pending ? "Enviando…" : "Enviar solicitud"}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
