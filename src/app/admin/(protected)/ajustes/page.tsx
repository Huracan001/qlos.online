"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { updateAdminPassword } from "@/lib/actions/auth";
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

export default function AdminSettingsPage() {
  const [password, setPassword] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const result = await updateAdminPassword(password);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      setPassword("");
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-gold/70">
          Cuenta
        </p>
        <h1 className="font-display mt-2 text-4xl">Ajustes</h1>
      </div>

      <Card className="max-w-xl border-gold/15">
        <CardHeader>
          <CardTitle>Cambiar contraseña</CardTitle>
          <CardDescription>
            Actualiza la contraseña de tu usuario administrador.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Nueva contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>
            <Button type="submit" disabled={pending}>
              {pending ? "Guardando…" : "Actualizar contraseña"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="max-w-xl border-gold/15">
        <CardHeader>
          <CardTitle>Cómo crear un administrador</CardTitle>
          <CardDescription>
            En Supabase: Authentication → crear usuario, luego insertar su UUID
            en la tabla <code className="text-gold-soft">admin_users</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto rounded-xl bg-black/40 p-4 text-xs text-muted-foreground">
{`insert into public.admin_users (id, email)
values ('USER_UUID', 'admin@qlos.com');`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
