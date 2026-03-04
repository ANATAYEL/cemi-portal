    import { useTranslations } from "next-intl";

    export default function Page() {
      const t = useTranslations();
      return (
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-slate-900">{t("page.publications.title")}</h1>
          <div className="card p-6 text-slate-700 whitespace-pre-line">
            <p>Área tipo biblioteca para revistas, volúmenes y documentos del CEMI.</p>
<ul className="list-disc pl-6 mt-4">
  <li>Revista CEMI — Volúmenes</li>
  <li>Documentos y ensayos</li>
  <li>Enlaces externos</li>
</ul>
          </div>
        </div>
      );
    }
