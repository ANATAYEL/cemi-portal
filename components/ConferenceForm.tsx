"use client";

import { useState } from "react";
import { Conference, ConferenceStatus, ConferenceType, GroupLevel } from "@/lib/types";

const GROUPS: GroupLevel[] = ["Aprendiz", "Compañeros", "Maestros"];
const STATUSES: ConferenceStatus[] = ["available", "recovering", "scheduled", "missing"];

export default function ConferenceForm({
  initial,
  actionLabel
}: {
  initial: Partial<Conference>;
  actionLabel: string;
}) {
  const [type, setType] = useState<ConferenceType>((initial.type as ConferenceType) || "public");

  return (
    <div className="card p-6">
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-slate-600">Tipo</label>
          <select className="select mt-1" name="type" defaultValue={initial.type || "public"} onChange={(e) => setType(e.target.value as any)}>
            <option value="public">Publica</option>
            <option value="private">Privada</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Grupo (solo privadas)</label>
          <select className="select mt-1" name="group_level" defaultValue={initial.group_level || ""} disabled={type !== "private"}>
            <option value="">—</option>
            {GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Número (opcional)</label>
          <input className="input mt-1" name="conference_no" defaultValue={initial.conference_no ?? ""} placeholder="Ej. 650" />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Ponente</label>
          <input className="input mt-1" name="speaker" defaultValue={initial.speaker || ""} />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Fecha (opcional)</label>
          <input className="input mt-1" type="date" name="date" defaultValue={initial.date || ""} />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Enlace (opcional)</label>
          <input className="input mt-1" name="url" defaultValue={initial.url || ""} placeholder="https://..." />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Estado</label>
          <select className="select mt-1" name="status" defaultValue={(initial.status as any) || "recovering"}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === "available" ? "Disponible" :
                 s === "recovering" ? "En recuperación" :
                 s === "scheduled" ? "Próximamente" : "No disponible"}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Título (ES-MX)</label>
          <input className="input mt-1" name="title_es_mx" defaultValue={initial.title_es_mx || ""} required />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Título (PT-BR, opcional)</label>
          <input className="input mt-1" name="title_pt_br" defaultValue={initial.title_pt_br || ""} />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Título (EN-US, opcional)</label>
          <input className="input mt-1" name="title_en_us" defaultValue={initial.title_en_us || ""} />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Título (FR-FR, opcional)</label>
          <input className="input mt-1" name="title_fr_fr" defaultValue={initial.title_fr_fr || ""} />
        </div>
      </div>

      <div className="mt-6">
        <button className="btn-primary" type="submit">{actionLabel}</button>
      </div>
    </div>
  );
}
