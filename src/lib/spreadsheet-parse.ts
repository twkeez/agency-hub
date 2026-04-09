import Papa from "papaparse";
import * as XLSX from "xlsx";

const MAX_BYTES = 5 * 1024 * 1024;

export async function parseSpreadsheetToRows(
  file: File,
): Promise<Record<string, unknown>[]> {
  if (file.size > MAX_BYTES) {
    throw new Error("File is too large (max 5 MB).");
  }

  const name = file.name.toLowerCase();

  if (name.endsWith(".csv")) {
    const text = await file.text();
    const result = Papa.parse<Record<string, unknown>>(text, {
      header: true,
      skipEmptyLines: "greedy",
    });
    if (result.errors.length) {
      const msg = result.errors.map((e) => e.message).join("; ");
      throw new Error(msg || "Could not parse CSV.");
    }
    return (result.data ?? []).filter(
      (row) => Object.keys(row).length > 0 && rowHasAnyValue(row),
    );
  }

  if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: "array" });
    const first = wb.SheetNames[0];
    if (!first) return [];
    const sheet = wb.Sheets[first];
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
      defval: "",
    });
    return rows.filter((row) => rowHasAnyValue(row));
  }

  throw new Error("Use a .csv, .xlsx, or .xls file (export from Excel or Sheets).");
}

function rowHasAnyValue(row: Record<string, unknown>): boolean {
  return Object.values(row).some((v) => String(v ?? "").trim() !== "");
}
