import Link from "next/link";
import { listConferences, deleteConference } from "@/lib/conferences";
import { AppLocale } from "@/i18n/routing";
import { formatConferenceNo } from "@/lib/types";
import { redirect } from "next/navigation";

export default async function AdminHome({ params }: { params: { locale: AppLocale } }) {
  const conferences = await listConferences({ limit: 200 });

  async function deleteAction(formData: FormData) {
    "use server";
    const id = String(formData.get("id") || "");
    await deleteConference(id);
    redirect(`/${params.locale}/admin`);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm text-slate-600">Últimas 200 conferencias</div>
        <Link className="btn-primary no-underline" href={`/${params.locale}/admin/nueva`}>Nueva conferencia</Link>
      </div>

      <div className="card overflow-hidden">
        <div className="grid grid-cols-12 gap-2 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600">
          <div className="col-span-2">No.</div>
          <div className="col-span-5">Título (ES)</div>
          <div className="col-span-3">Ponente</div>
          <div className="col-span-2">Acciones</div>
        </div>
        {conferences.map((c) => (
          <div key={c.id} className="grid grid-cols-12 gap-2 px-4 py-3 border-t border-slate-100 text-sm">
            <div className="col-span-2 text-slate-600">{formatConferenceNo(c)}</div>
            <div className="col-span-5 font-medium">{c.title_es_mx}</div>
            <div className="col-span-3 text-slate-700">{c.speaker}</div>
            <div className="col-span-2 flex gap-2">
              <Link className="btn-outline no-underline px-3 py-1.5" href={`/${params.locale}/admin/${c.id}`}>Editar</Link>
              <form action={deleteAction}>
                <input type="hidden" name="id" value={c.id} />
                <button className="btn-outline px-3 py-1.5" type="submit">Eliminar</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
