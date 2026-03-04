import { useTranslations } from "next-intl";
import Link from "next/link";
import { AppLocale } from "@/i18n/routing";

export default function Home({ params }: { params: { locale: AppLocale } }) {
  const t = useTranslations();
  return (
    <div className="space-y-12">
      <section className="card p-10 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            {t("hero.title")}
          </h1>
          <p className="mt-3 text-slate-700 text-lg">
            {t("hero.subtitle")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary no-underline" href={`/${params.locale}/conferencias`}>
              {t("hero.cta1")}
            </Link>
            <Link className="btn-outline no-underline" href={`/${params.locale}/publicaciones`}>
              {t("hero.cta2")}
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <div className="text-sm font-semibold text-cemiBlue">{t("section.mission.title")}</div>
          <p className="mt-3 text-slate-700">{t("section.mission.body")}</p>
        </div>
        <div className="card p-6">
          <div className="text-sm font-semibold text-cemiBlue">{t("section.vision.title")}</div>
          <p className="mt-3 text-slate-700">{t("section.vision.body")}</p>
        </div>
      </section>

      <section className="card p-6">
        <div className="text-sm font-semibold text-cemiBlue">Acceso rápido</div>
        <div className="mt-4 grid gap-3 md:grid-cols-3 text-sm">
          <Link className="btn-outline no-underline" href={`/${params.locale}/el-cemi`}>El C.E.M.I.</Link>
          <Link className="btn-outline no-underline" href={`/${params.locale}/actividades`}>Actividades</Link>
          <Link className="btn-outline no-underline" href={`/${params.locale}/contacto`}>Contacto</Link>
        </div>
      </section>
    </div>
  );
}
