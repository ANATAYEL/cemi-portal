import { AppLocale } from "@/i18n/routing";
import { checkPassword, setAdminCookie } from "@/lib/admin";
import { redirect } from "next/navigation";

export default function LoginPage({ params }: { params: { locale: AppLocale } }) {
  async function loginAction(formData: FormData) {
    "use server";
    const pw = String(formData.get("password") || "");
    if (checkPassword(pw)) {
      setAdminCookie();
      redirect(`/${params.locale}/admin`);
    }
    redirect(`/${params.locale}/admin/login?error=1`);
  }

  return (
    <div className="max-w-md">
      <div className="card p-6">
        <h1 className="text-xl font-bold text-slate-900">Acceso</h1>
        <p className="mt-2 text-sm text-slate-600">
          Ingresa la contraseña de administración.
        </p>
        <form className="mt-4 space-y-3" action={loginAction}>
          <input className="input" type="password" name="password" placeholder="Contraseña" />
          <button className="btn-primary w-full" type="submit">Entrar</button>
        </form>
      </div>
    </div>
  );
}
