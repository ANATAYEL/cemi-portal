import Link from "next/link";
import { useTranslations } from "next-intl";
import FlagSwitcher from "./FlagSwitcher";
import { AppLocale } from "@/i18n/routing";

export default function Nav({ locale }: { locale: AppLocale }) {
  const t = useTranslations();
  return (
    <header className="bg-white">
      <div className="container py-4 flex items-center justify-between gap-4">
        <Link href={`/${locale}`} className="flex items-center gap-3 no-underline">
          <div className="h-11 w-11 rounded-xl bg-cemiBlue/10 flex items-center justify-center font-bold text-cemiBlue">
            C
          </div>
          <div className="leading-tight">
            <div className="font-semibold text-slate-900">{t("siteName")}</div>
            <div className="text-xs text-slate-600">Portal–Biblioteca</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm">
          <Link href={`/${locale}`}>{t("nav.home")}</Link>
          <Link href={`/${locale}/el-cemi`}>{t("nav.about")}</Link>
          <Link href={`/${locale}/actividades`}>{t("nav.activities")}</Link>
          <Link href={`/${locale}/conferencias`}>{t("nav.conferences")}</Link>
          <Link href={`/${locale}/publicaciones`}>{t("nav.publications")}</Link>
          <Link href={`/${locale}/contacto`}>{t("nav.contact")}</Link>
        </nav>

        <div className="flex items-center gap-3">
          <FlagSwitcher current={locale} />
        </div>
      </div>
      <div className="hr-gold" />
    </header>
  );
}
