import { AdminMobileNav } from "@/components/admin/admin-mobile-nav";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-ink">
      <div className="sticky top-0 hidden h-screen md:block">
        <AdminSidebar />
      </div>
      <div className="flex min-h-screen flex-1 flex-col">
        <div className="border-b border-gold/10 px-4 py-3 md:hidden">
          <p className="font-display tracking-[0.3em] text-gold-soft">QLOS</p>
          <div className="mt-3">
            <AdminMobileNav />
          </div>
        </div>
        <main className="flex-1 px-4 py-8 md:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
