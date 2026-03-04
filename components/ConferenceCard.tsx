import { Conference, getTitleByLocale, formatConferenceNo } from "@/lib/types";
import { useTranslations } from "next-intl";

export default function ConferenceCard({ c, locale }: { c: Conference; locale: string }) {
  const t = useTranslations();
  const title = getTitleByLocale(c, locale);

  const statusLabel =
    c.status === "available" ? t("status.available") :
    c.status === "recovering" ? t("status.recovering") :
    c.status === "scheduled" ? t("status.scheduled") :
    t("status.missing");

  const statusClass =
    c.status === "available" ? "badge-gold" :
    c.status === "recovering" ? "badge-slate" :
    c.status === "scheduled" ? "badge-blue" :
    "badge-slate";

  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500">{formatConferenceNo(c)} · {c.date || ""}</div>
          <div className="mt-1 text-lg font-semibold text-slate-900">{title}</div>
          <div className="mt-1 text-sm text-slate-700">{c.speaker}</div>
          {c.type === "private" && c.group_level && (
            <div className="mt-2 inline-flex items-center gap-2">
              <span className="badge-blue">{c.group_level}</span>
              <span className={`${statusClass}`}>{statusLabel}</span>
            </div>
          )}
          {c.type === "public" && (
            <div className="mt-2 inline-flex items-center gap-2">
              <span className={`${statusClass}`}>{statusLabel}</span>
            </div>
          )}
        </div>
        {c.type === "private" && <span className="badge-blue">{t("conferences.private")}</span>}
        {c.type === "public" && <span className="badge-blue">{t("conferences.public")}</span>}
      </div>

      <div className="mt-2">
        {c.url ? (
          <a className="btn-primary no-underline" href={c.url} target="_blank" rel="noreferrer">
            {t("btn.open")}
          </a>
        ) : (
          <span className="text-sm text-slate-500">{statusLabel}</span>
        )}
      </div>
    </div>
  );
}
