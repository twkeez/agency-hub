import type { HealthStatus } from "@/types/database";
import { slugify } from "@/lib/slug";

/** Normalize spreadsheet header / key for matching. */
export function normalizeHeaderKey(key: string): string {
  return key
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[_-]+/g, " ");
}

const FIELD_ALIASES: Record<string, string[]> = {
  client_name: [
    "client name",
    "client",
    "company",
    "name",
    "business name",
    "account name",
  ],
  website: ["website", "url", "domain", "site", "web"],
  contact_email: ["contact email", "email", "e-mail"],
  contact_phone: ["contact phone", "phone", "telephone", "mobile"],
  primary_contact: ["primary contact", "contact", "contact name"],
  seo_active: ["seo active", "seo", "seo service"],
  ppc_active: ["ppc active", "ppc", "google ads", "ads"],
  smm_active: ["smm active", "smm", "social", "social media"],
  health_status: ["health status", "health", "status", "health indicator"],
  account_manager: ["account manager", "manager", "am", "owner"],
  notes: ["notes", "note", "comments", "description"],
};

function buildAliasLookup(): Map<string, string> {
  const out = new Map<string, string>();
  for (const [field, aliases] of Object.entries(FIELD_ALIASES)) {
    for (const a of aliases) {
      out.set(normalizeHeaderKey(a), field);
    }
    out.set(normalizeHeaderKey(field.replace(/_/g, " ")), field);
  }
  return out;
}

const ALIAS_LOOKUP = buildAliasLookup();

/** Map row keys (any casing) → canonical field names. */
export function normalizeRowKeys(
  row: Record<string, unknown>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [rawKey, rawVal] of Object.entries(row)) {
    const nk = normalizeHeaderKey(rawKey);
    const field = ALIAS_LOOKUP.get(nk);
    const key = field ?? nk.replace(/\s+/g, "_");
    const val = String(rawVal ?? "").trim();
    if (val === "") continue;
    if (out[key] !== undefined && out[key] !== "") continue;
    out[key] = val;
  }
  return out;
}

export function parseYesNo(value: string | undefined): boolean {
  if (value == null || value === "") return false;
  const v = value.trim().toLowerCase();
  return (
    v === "yes" ||
    v === "y" ||
    v === "true" ||
    v === "1" ||
    v === "x" ||
    v === "on"
  );
}

export function parseHealth(value: string | undefined): HealthStatus {
  const v = (value ?? "").trim().toLowerCase();
  if (v === "yellow" || v === "amber" || v === "warn" || v === "warning") {
    return "yellow";
  }
  if (v === "red" || v === "critical" || v === "bad" || v === "alert") {
    return "red";
  }
  if (v === "green" || v === "good" || v === "ok" || v === "healthy") {
    return "green";
  }
  return "green";
}

export function normalizeWebsite(value: string | undefined): string | null {
  if (value == null) return null;
  const t = value.trim();
  if (!t) return null;
  if (/^https?:\/\//i.test(t)) return t;
  if (/^www\./i.test(t)) return `https://${t}`;
  if (t.includes(".") && !/\s/.test(t)) return `https://${t}`;
  return t;
}

export function emptyToNull(value: string | undefined): string | null {
  const t = (value ?? "").trim();
  return t ? t : null;
}

export type ClientInsertPayload = {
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
};

/** Extract client fields after `normalizeRowKeys` (spreadsheet / CSV row). */
export function payloadFromNormalizedRow(
  row: Record<string, unknown>,
): ClientInsertPayload | null {
  const flat = normalizeRowKeys(row);
  const name = (flat.client_name ?? "").trim();
  if (!name) return null;

  return {
    slug: "",
    client_name: name,
    website: normalizeWebsite(flat.website),
    contact_email: emptyToNull(flat.contact_email),
    contact_phone: emptyToNull(flat.contact_phone),
    primary_contact: emptyToNull(flat.primary_contact),
    seo_active: parseYesNo(flat.seo_active),
    ppc_active: parseYesNo(flat.ppc_active),
    smm_active: parseYesNo(flat.smm_active),
    health_status: parseHealth(flat.health_status),
    account_manager: emptyToNull(flat.account_manager),
    notes: emptyToNull(flat.notes),
  };
}

/** Allocate unique slugs for a batch of names. */
export function allocateUniqueSlugs(
  names: string[],
  existingSlugs: Set<string>,
): string[] {
  const slugs: string[] = [];
  const used = new Set(existingSlugs);
  for (const name of names) {
    const base = slugify(name) || "client";
    let candidate = base;
    let n = 2;
    while (used.has(candidate)) {
      candidate = `${base}-${n++}`;
    }
    used.add(candidate);
    slugs.push(candidate);
  }
  return slugs;
}

export function assignSlug(payload: ClientInsertPayload, slug: string) {
  return { ...payload, slug };
}
