import { useTranslations } from "next-intl";
import Link from "next/link";
import { AppLocale } from "@/i18n/routing";

export default function Footer({ locale }: { locale: AppLocale }) {
  const t = useTranslations();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="container py-10 grid gap-6 md:grid-cols-4">
        <div>
          <div className="font-semibold">CEMI</div>
          <div className="text-sm text-slate-600 mt-2">
            Centro de Estudios Masónicos Internacionales.
          </div>
        </div>
        <div className="text-sm">
          <div className="font-semibold mb-2">{t("nav.conferences")}</div>
          <ul className="space-y-1">
            <li><Link href={`/${locale}/conferencias`}>{t("conferences.public")}</Link></li>
            <li><Link href={`/${locale}/conferencias?tab=private`}>{t("conferences.private")}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="font-semibold mb-2">{t("nav.about")}</div>
          <ul className="space-y-1">
            <li><Link href={`/${locale}/historia`}>{t("nav.history")}</Link></li>
            <li><Link href={`/${locale}/directorio`}>{t("nav.directory")}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="font-semibold mb-2">{t("nav.contact")}</div>
          <div className="text-slate-600">contacto@cemi.global</div>
        </div>
      </div>
      <div className="container pb-8 text-xs text-slate-500">
        © {new Date().getFullYear()} CEMI
      </div>
    </footer>
  );
}
