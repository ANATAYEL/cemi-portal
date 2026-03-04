import { supabase } from "./supabase";
import { Conference, ConferenceType, GroupLevel, ConferenceStatus } from "./types";

export async function listConferences(params: {
  type?: ConferenceType;
  q?: string;
  group?: GroupLevel | "all";
  status?: ConferenceStatus | "all";
  limit?: number;
}) {
  const { type, q, group = "all", status = "all", limit = 100 } = params;

  let query = supabase
    .from("conferences")
    .select("*")
    .order("date", { ascending: false, nullsFirst: false })
    .order("conference_no", { ascending: false, nullsFirst: false })
    .limit(limit);

  if (type) query = query.eq("type", type);
  if (group !== "all") query = query.eq("group_level", group);
  if (status !== "all") query = query.eq("status", status);

  if (q && q.trim()) {
    // Use full-text search on generated tsvector column
    query = query.textSearch("search_tsv", q.trim(), { type: "websearch", config: "spanish" });
  }

  const { data, error } = await query;
  if (error) throw error;
  return data as Conference[];
}

export async function getConference(id: string) {
  const { data, error } = await supabase.from("conferences").select("*").eq("id", id).single();
  if (error) throw error;
  return data as Conference;
}

export async function createConference(payload: Omit<Conference, "id" | "created_at">) {
  const { data, error } = await supabase.from("conferences").insert(payload).select("*").single();
  if (error) throw error;
  return data as Conference;
}

export async function updateConference(id: string, payload: Partial<Omit<Conference, "id" | "created_at">>) {
  const { data, error } = await supabase.from("conferences").update(payload).eq("id", id).select("*").single();
  if (error) throw error;
  return data as Conference;
}

export async function deleteConference(id: string) {
  const { error } = await supabase.from("conferences").delete().eq("id", id);
  if (error) throw error;
  return true;
}
