import type { AiAlertRow, ClientRow, TaskRow } from "@/types/database";

/** Mirrors `data/Master_*_Import.csv` + seed when Supabase env is not set. */
const C1 = "11111111-1111-1111-1111-111111111101";
const C2 = "11111111-1111-1111-1111-111111111102";
const C3 = "11111111-1111-1111-1111-111111111103";

export const fallbackClients: ClientRow[] = [
  {
    id: C1,
    slug: "broadway-oaks",
    client_name: "Broadway Oaks",
    website: "https://broadwayoaks.example.com",
    contact_email: "marketing@broadwayoaks.example.com",
    contact_phone: "555-0101",
    primary_contact: "Jordan Lee",
    seo_active: true,
    ppc_active: true,
    smm_active: false,
    health_status: "yellow",
    account_manager: "Alex Rivera",
    notes: "Focus on local SERP.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: C2,
    slug: "summit-ridge",
    client_name: "Summit Ridge Dental",
    website: "https://summitridge.example.com",
    contact_email: "front@summitridge.example.com",
    contact_phone: "555-0102",
    primary_contact: "Dr. Patel",
    seo_active: true,
    ppc_active: false,
    smm_active: true,
    health_status: "green",
    account_manager: "Alex Rivera",
    notes: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: C3,
    slug: "northstar-legal",
    client_name: "Northstar Legal Group",
    website: "https://northstarlegal.example.com",
    contact_email: "ops@northstarlegal.example.com",
    contact_phone: "555-0103",
    primary_contact: "Chris Morgan",
    seo_active: true,
    ppc_active: true,
    smm_active: true,
    health_status: "red",
    account_manager: "Jamie Chen",
    notes: "CPC spike last week — monitor.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const fallbackTasks: TaskRow[] = [
  {
    id: "22222222-2222-2222-2222-222222222201",
    client_id: C1,
    task: "Refresh location landing copy",
    status: "In progress",
    due_date: "2026-04-15",
    priority: "High",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-2222-2222-222222222202",
    client_id: C1,
    task: "Audit Search Console coverage",
    status: "Open",
    due_date: "2026-04-20",
    priority: "Medium",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-2222-2222-222222222203",
    client_id: C2,
    task: "Post April social calendar",
    status: "Done",
    due_date: null,
    priority: "Low",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "22222222-2222-2222-2222-222222222204",
    client_id: C3,
    task: "Pause underperforming RSA group",
    status: "Open",
    due_date: "2026-04-12",
    priority: "High",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const fallbackAlerts: AiAlertRow[] = [
  {
    id: "33333333-3333-3333-3333-333333333301",
    client_id: C1,
    title: "CPC increased ~20% on Broadway Oaks",
    body: "Search terms report shows branded CPC up vs prior 7 days. Review match types and negatives.",
    severity: "warning",
    created_at: new Date().toISOString(),
  },
  {
    id: "33333333-3333-3333-3333-333333333302",
    client_id: null,
    title: "Portfolio: sync Google Ads MCC",
    body: "Placeholder — connect Ads API to enable automated alerts.",
    severity: "info",
    created_at: new Date().toISOString(),
  },
];
