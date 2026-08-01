"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { loginSchema, type LoginFormValues } from "@/lib/validations/product";
import { loginAdmin } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AdminLoginForm() {
  const searchParams = useSearchParams();
  const unauthorized = searchParams.get("error") === "unauthorized";
  const [error, setError] = useState<string | null>(
    unauthorized ? "Esta cuenta no tiene permisos de administrador" : null
  );
  const [pending, startTransition] = useTransition();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginFormValues) {
    setError(null);
    startTransition(async () => {
      const result = await loginAdmin(values);
      if (result && !result.success) {
        setError(result.message);
      }
    });
  }

  return (
    <Card className="w-full max-w-md border-gold/20 bg-charcoal/80 backdrop-blur-xl">
      <CardHeader className="text-center">
        <p className="font-display text-3xl tracking-[0.35em] text-gold-soft">
          QLOS
        </p>
        <CardTitle className="mt-4 text-xl">Acceso administrador</CardTitle>
        <CardDescription>Solo personal autorizado</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...form.register("email")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              {...form.register("password")}
            />
          </div>
          {error && <p className="text-sm text-red-300">{error}</p>}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Entrando…" : "Ingresar"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
