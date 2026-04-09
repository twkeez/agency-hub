export type HealthStatus = "green" | "yellow" | "red";

export type TaskStatus = string;

export interface ClientRow {
  id: string;
  slug: string;
  client_name: string;
  website: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  primary_contact: string | null;
  seo_active: boolean;
  ppc_active: boolean;
  smm_active: boolean;
  health_status: HealthStatus;
  account_manager: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskRow {
  id: string;
  client_id: string;
  task: string;
  status: string;
  due_date: string | null;
  priority: string | null;
  created_at: string;
  updated_at: string;
}

export interface AiAlertRow {
  id: string;
  client_id: string | null;
  title: string;
  body: string | null;
  severity: "info" | "warning" | "critical";
  created_at: string;
}
