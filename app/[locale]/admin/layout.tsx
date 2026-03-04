import { AppLocale } from "@/i18n/routing";
import Link from "next/link";
import { isAdmin, clearAdminCookie } from "@/lib/admin";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: AppLocale };
}) {
  const admin = isAdmin();
  if (!admin) {
    redirect(`/${params.locale}/admin/login`);
  }

  async function logoutAction() {
    "use server";
    clearAdminCookie();
    redirect(`/${params.locale}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-slate-500">CEMI</div>
          <h1 className="text-2xl font-bold">Administración</h1>
        </div>
        <div className="flex gap-2">
          <Link className="btn-outline no-underline" href={`/${params.locale}/admin`}>Conferencias</Link>
          <form action={logoutAction}>
            <button className="btn-primary" type="submit">Salir</button>
          </form>
        </div>
      </div>
      {children}
    </div>
  );
}
