export type ConferenceStatus = "available" | "recovering" | "missing" | "scheduled";
export type ConferenceType = "public" | "private";
export type GroupLevel = "Aprendiz" | "Compañeros" | "Maestros";

export type Conference = {
  id: string;
  type: ConferenceType;
  group_level: GroupLevel | null;
  conference_no: number | null;
  title_es_mx: string;
  title_pt_br: string | null;
  title_en_us: string | null;
  title_fr_fr: string | null;
  speaker: string;
  date: string | null; // YYYY-MM-DD
  url: string | null;
  status: ConferenceStatus;
  created_at: string;
};

export function getTitleByLocale(c: Conference, locale: string) {
  const key = locale.toLowerCase();
  const fallback = c.title_es_mx;
  if (key === "pt-br") return c.title_pt_br || fallback;
  if (key === "en-us") return c.title_en_us || fallback;
  if (key === "fr-fr") return c.title_fr_fr || fallback;
  return fallback;
}

export function formatConferenceNo(c: Conference) {
  return c.conference_no ? `N° ${c.conference_no}` : "S/N";
}
