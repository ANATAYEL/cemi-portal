import { AppLocale } from "@/i18n/routing";
import ConferenceForm from "@/components/ConferenceForm";
import { getConference, updateConference } from "@/lib/conferences";
import { redirect } from "next/navigation";

export default async function EditConference({
  params
}: {
  params: { locale: AppLocale; id: string };
}) {
  const c = await getConference(params.id);

  async function updateAction(formData: FormData) {
    "use server";
    const payload = {
      type: String(formData.get("type") || "public"),
      group_level: (String(formData.get("group_level") || "") || null),
      conference_no: (String(formData.get("conference_no") || "").trim() ? Number(formData.get("conference_no")) : null),
      speaker: String(formData.get("speaker") || "").trim(),
      date: (String(formData.get("date") || "") || null),
      url: (String(formData.get("url") || "").trim() || null),
      status: String(formData.get("status") || "recovering"),
      title_es_mx: String(formData.get("title_es_mx") || "").trim(),
      title_pt_br: (String(formData.get("title_pt_br") || "").trim() || null),
      title_en_us: (String(formData.get("title_en_us") || "").trim() || null),
      title_fr_fr: (String(formData.get("title_fr_fr") || "").trim() || null)
    } as any;

    await updateConference(params.id, payload);
    redirect(`/${params.locale}/admin`);
  }

  return (
    <form action={updateAction}>
      <ConferenceForm initial={c as any} actionLabel="Guardar" />
    </form>
  );
}
