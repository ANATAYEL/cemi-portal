import { useTranslations } from "next-intl";
import { listConferences } from "@/lib/conferences";
import ConferenceCard from "@/components/ConferenceCard";
import { AppLocale } from "@/i18n/routing";
import { ConferenceStatus, GroupLevel } from "@/lib/types";

const GROUPS: (GroupLevel | "all")[] = ["all", "Aprendiz", "Compañeros", "Maestros"];
const STATUSES: (ConferenceStatus | "all")[] = ["all", "available", "recovering", "scheduled", "missing"];

export default async function ConferencesPage({
  params,
  searchParams
}: {
  params: { locale: AppLocale };
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const t = useTranslations();

  const tab = (searchParams.tab as string) || "public";
  const q = (searchParams.q as string) || "";
  const group = (searchParams.group as any) || "all";
  const status = (searchParams.status as any) || "all";

  const type = tab === "private" ? "private" : "public";

  const conferences = await listConferences({
    type,
    q,
    group: type === "private" ? group : "all",
    status
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">{t("conferences.title")}</h1>

      <div className="card p-4">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`/${params.locale}/conferencias?tab=public`}
            className={`btn ${type === "public" ? "bg-cemiBlue text-white" : "bg-slate-100 text-slate-800 hover:bg-slate-200"} no-underline`}
          >
            {t("conferences.public")}
          </a>
          <a
            href={`/${params.locale}/conferencias?tab=private`}
            className={`btn ${type === "private" ? "bg-cemiBlue text-white" : "bg-slate-100 text-slate-800 hover:bg-slate-200"} no-underline`}
          >
            {t("conferences.private")}
          </a>
        </div>

        <form className="mt-4 grid gap-3 md:grid-cols-4" action={`/${params.locale}/conferencias`} method="get">
          <input type="hidden" name="tab" value={tab} />
          <input className="input md:col-span-2" name="q" defaultValue={q} placeholder={t("conferences.search")} />

          {type === "private" ? (
            <select className="select" name="group" defaultValue={group}>
              {GROUPS.map((g) => (
                <option key={g} value={g}>{g === "all" ? t("conferences.filter.all") : g}</option>
              ))}
            </select>
          ) : (
            <div className="hidden md:block" />
          )}

          <select className="select" name="status" defaultValue={status}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? t("conferences.filter.all") :
                 s === "available" ? t("status.available") :
                 s === "recovering" ? t("status.recovering") :
                 s === "scheduled" ? t("status.scheduled") :
                 t("status.missing")}
              </option>
            ))}
          </select>

          <div className="md:col-span-4 flex gap-2">
            <button className="btn-primary" type="submit">{t("btn.view")}</button>
            <a className="btn-outline no-underline" href={`/${params.locale}/conferencias?tab=${tab}`}>{t("form.cancel")}</a>
          </div>
        </form>

        {type === "private" && (
          <p className="mt-4 text-sm text-slate-600">{t("conferences.note.private")}</p>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {conferences.map((c) => (
          <ConferenceCard key={c.id} c={c} locale={params.locale} />
        ))}
      </div>

      {conferences.length === 0 && (
        <div className="text-sm text-slate-600">Sin resultados.</div>
      )}
    </div>
  );
}
