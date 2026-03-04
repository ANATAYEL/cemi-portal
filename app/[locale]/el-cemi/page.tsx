    import { useTranslations } from "next-intl";

    export default function Page() {
      const t = useTranslations();
      return (
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-slate-900">{t("page.about.title")}</h1>
          <div className="card p-6 text-slate-700 whitespace-pre-line">
            <p><strong>Quiénes somos.</strong> Academia liberal, humanista y filantrópica conformada por masones de todo el mundo, sin importar rito, oriente u obediencia.</p>
<p className="mt-4">Este portal organiza conferencias y publicaciones para facilitar la consulta del acervo del CEMI.</p>
          </div>
        </div>
      );
    }
