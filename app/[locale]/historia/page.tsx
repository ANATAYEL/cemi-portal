    import { useTranslations } from "next-intl";

    export default function Page() {
      const t = useTranslations();
      return (
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-slate-900">{t("page.history.title")}</h1>
          <div className="card p-6 text-slate-700 whitespace-pre-line">
            <p>Sección institucional para narrar el origen, hitos y evolución del CEMI.</p>
<p className="mt-4">Recomendación: incluir una nota sobre la recuperación del acervo (conferencias tempranas afectadas por políticas de plataforma).</p>
          </div>
        </div>
      );
    }
