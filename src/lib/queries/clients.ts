import { createClient } from "@/lib/supabase/server";
import { hasSupabaseConfig } from "@/lib/env";
import { fallbackAlerts, fallbackClients, fallbackTasks } from "@/data/fallback";
import type { AiAlertRow, ClientRow, TaskRow } from "@/types/database";

export async function getClients(): Promise<ClientRow[]> {
  if (!hasSupabaseConfig()) {
    return [...fallbackClients].sort((a, b) =>
      a.client_name.localeCompare(b.client_name),
    );
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("client_name", { ascending: true });
  if (error) throw error;
  return (data ?? []) as ClientRow[];
}

export async function getClientBySlug(slug: string): Promise<ClientRow | null> {
  if (!hasSupabaseConfig()) {
    return fallbackClients.find((c) => c.slug === slug) ?? null;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data as ClientRow | null;
}

export async function getTasksForClient(clientId: string): Promise<TaskRow[]> {
  if (!hasSupabaseConfig()) {
    return fallbackTasks
      .filter((t) => t.client_id === clientId)
      .sort((a, b) => (a.due_date ?? "").localeCompare(b.due_date ?? ""));
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("client_id", clientId)
    .order("due_date", { ascending: true, nullsFirst: false });
  if (error) throw error;
  return (data ?? []) as TaskRow[];
}

export async function getAiAlerts(options?: {
  clientId?: string;
}): Promise<AiAlertRow[]> {
  if (!hasSupabaseConfig()) {
    let rows = [...fallbackAlerts];
    if (options?.clientId) {
      rows = rows.filter(
        (a) => a.client_id === options.clientId || a.client_id === null,
      );
    }
    return rows.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  }
  const supabase = await createClient();
  if (options?.clientId) {
    const { data, error } = await supabase
      .from("ai_alerts")
      .select("*")
      .or(`client_id.eq.${options.clientId},client_id.is.null`)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as AiAlertRow[];
  }
  const { data, error } = await supabase
    .from("ai_alerts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as AiAlertRow[];
}
