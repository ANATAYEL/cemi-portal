    import { useTranslations } from "next-intl";

    export default function Page() {
      const t = useTranslations();
      return (
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-slate-900">{t("page.activities.title")}</h1>
          <div className="card p-6 text-slate-700 whitespace-pre-line">
            <p>En esta sección puedes publicar el calendario de actividades (mensual) y enlaces a horarios o programación.</p>
<ul className="list-disc pl-6 mt-4">
  <li>Calendario mensual</li>
  <li>Próximas conferencias</li>
  <li>Enlaces de transmisión / grabación</li>
</ul>
          </div>
        </div>
      );
    }
