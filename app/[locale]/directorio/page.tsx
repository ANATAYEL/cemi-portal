    import { useTranslations } from "next-intl";

    export default function Page() {
      const t = useTranslations();
      return (
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-slate-900">{t("page.directory.title")}</h1>
          <div className="card p-6 text-slate-700 whitespace-pre-line">
            <p>Directorio del Consejo y miembros del CEMI (estructura y cargos).</p>
<p className="mt-4">Puede administrarse desde el panel en una siguiente fase, si lo deseas.</p>
          </div>
        </div>
      );
    }
