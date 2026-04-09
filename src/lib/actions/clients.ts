"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseConfig } from "@/lib/env";
import {
  allocateUniqueSlugs,
  assignSlug,
  emptyToNull,
  normalizeWebsite,
  parseHealth,
  payloadFromNormalizedRow,
  type ClientInsertPayload,
} from "@/lib/client-import";
import { slugify } from "@/lib/slug";
import { parseSpreadsheetToRows } from "@/lib/spreadsheet-parse";
import {
  initialBulkState,
  type BulkImportState,
  type ClientFormState,
} from "@/lib/actions/client-intake-state";

function requireSupabaseMessage(): string {
  return "Supabase is not configured. In the agency-hub folder, edit .env.local: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY from Supabase → Settings → API, then restart the dev server.";
}

async function fetchExistingSlugs(): Promise<Set<string>> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("clients").select("slug");
  if (error) throw error;
  return new Set((data ?? []).map((r) => r.slug as string));
}

function payloadFromForm(formData: FormData): ClientInsertPayload | null {
  const name = (formData.get("client_name") as string | null)?.trim() ?? "";
  if (!name) return null;

  return {
    slug: "",
    client_name: name,
    website: normalizeWebsite(
      (formData.get("website") as string | null) ?? undefined,
    ),
    contact_email: emptyToNull(
      (formData.get("contact_email") as string | null) ?? undefined,
    ),
    contact_phone: emptyToNull(
      (formData.get("contact_phone") as string | null) ?? undefined,
    ),
    primary_contact: emptyToNull(
      (formData.get("primary_contact") as string | null) ?? undefined,
    ),
    seo_active: formData.get("seo_active") === "on",
    ppc_active: formData.get("ppc_active") === "on",
    smm_active: formData.get("smm_active") === "on",
    health_status: parseHealth(
      (formData.get("health_status") as string | null) ?? undefined,
    ),
    account_manager: emptyToNull(
      (formData.get("account_manager") as string | null) ?? undefined,
    ),
    notes: emptyToNull((formData.get("notes") as string | null) ?? undefined),
  };
}

export async function createClientAction(
  _prev: ClientFormState,
  formData: FormData,
): Promise<ClientFormState> {
  if (!hasSupabaseConfig()) {
    return { ok: false, message: requireSupabaseMessage() };
  }

  const payload = payloadFromForm(formData);
  if (!payload) {
    return { ok: false, message: "Client name is required." };
  }

  try {
    const existing = await fetchExistingSlugs();
    const [slug] = allocateUniqueSlugs([payload.client_name], existing);
    const row = assignSlug(payload, slug);

    const supabase = await createClient();
    const { error } = await supabase.from("clients").insert(row);
    if (error) throw error;

    revalidatePath("/");
    revalidatePath("/clients");
    redirect(`/clients/${slug}`);
  } catch (e) {
    if (isRedirectError(e)) throw e;
    return {
      ok: false,
      message: e instanceof Error ? e.message : "Could not save client.",
    };
  }
}

function isRedirectError(e: unknown): boolean {
  return (
    typeof e === "object" &&
    e !== null &&
    "digest" in e &&
    String((e as { digest?: string }).digest ?? "").startsWith("NEXT_REDIRECT")
  );
}

export async function bulkImportClientsAction(
  _prev: BulkImportState,
  formData: FormData,
): Promise<BulkImportState> {
  if (!hasSupabaseConfig()) {
    return {
      ...initialBulkState,
      ok: false,
      message: requireSupabaseMessage(),
    };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return {
      ...initialBulkState,
      ok: false,
      message: "Choose a spreadsheet file to upload.",
    };
  }

  let rows: Record<string, unknown>[];
  try {
    rows = await parseSpreadsheetToRows(file);
  } catch (e) {
    return {
      ...initialBulkState,
      ok: false,
      message: e instanceof Error ? e.message : "Could not read file.",
    };
  }

  if (rows.length === 0) {
    return {
      ...initialBulkState,
      ok: false,
      message: "No data rows found (check the header row and first sheet).",
    };
  }

  const payloads: ClientInsertPayload[] = [];
  const rowErrors: string[] = [];

  rows.forEach((raw, index) => {
    const rowNum = index + 2;
    const p = payloadFromNormalizedRow(raw);
    if (!p) {
      rowErrors.push(`Row ${rowNum}: missing client name (or unknown columns).`);
      return;
    }
    payloads.push(p);
  });

  if (payloads.length === 0) {
    return {
      ...initialBulkState,
      ok: false,
      message:
        rowErrors.slice(0, 5).join(" ") ||
        "No valid rows. Include a Client Name column (see Master_Clients_Import.csv).",
      errors: rowErrors,
    };
  }

  try {
    const existing = await fetchExistingSlugs();
    const names = payloads.map((p) => p.client_name);
    const slugs = allocateUniqueSlugs(names, existing);

    const toInsert = payloads.map((p, i) =>
      assignSlug(p, slugs[i] ?? (slugify(p.client_name) || "client")),
    );

    const supabase = await createClient();
    const { error } = await supabase.from("clients").insert(toInsert);
    if (error) throw error;

    revalidatePath("/");
    revalidatePath("/clients");

    const skipped = rowErrors.length;
    const msg =
      skipped > 0
        ? `Imported ${toInsert.length} client(s). ${skipped} row(s) skipped.`
        : `Imported ${toInsert.length} client(s).`;

    return {
      ok: true,
      message: msg,
      imported: toInsert.length,
      skipped,
      errors: rowErrors,
    };
  } catch (e) {
    return {
      ...initialBulkState,
      ok: false,
      message:
        e instanceof Error ? e.message : "Bulk import failed. Try again.",
      errors: rowErrors,
    };
  }
}

