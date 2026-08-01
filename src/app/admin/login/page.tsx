import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <Suspense
        fallback={
          <div className="h-80 w-full max-w-md animate-pulse rounded-3xl bg-white/5" />
        }
      >
        <AdminLoginForm />
      </Suspense>
    </div>
  );
}
