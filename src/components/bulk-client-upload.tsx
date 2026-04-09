"use client";

import { useActionState } from "react";
import { bulkImportClientsAction } from "@/lib/actions/clients";
import { initialBulkState } from "@/lib/actions/client-intake-state";

export function BulkClientUpload() {
  const [state, formAction, pending] = useActionState(
    bulkImportClientsAction,
    initialBulkState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {state.message ? (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            state.ok
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
              : "border-red-500/30 bg-red-500/10 text-red-200"
          }`}
        >
          {state.message}
        </div>
      ) : null}

      <div className="rounded-xl border border-dashed border-zinc-600 bg-zinc-950/40 px-5 py-8 text-center">
        <input
          type="file"
          name="file"
          accept=".csv,.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
          className="mx-auto block w-full max-w-sm text-sm text-zinc-400 file:mr-4 file:rounded-lg file:border-0 file:bg-zinc-800 file:px-4 file:py-2 file:text-sm file:font-medium file:text-zinc-200 hover:file:bg-zinc-700"
        />
        <p className="mt-4 text-xs text-zinc-500">
          First sheet / header row should match your export:{" "}
          <code className="text-zinc-400">Client Name</code>,{" "}
          <code className="text-zinc-400">Website</code>, services, etc.
        </p>
        <p className="mt-2 text-xs text-zinc-500">
          <a
            href="/Master_Clients_Import.csv"
            className="text-indigo-400 hover:text-indigo-300"
            download
          >
            Download sample CSV
          </a>{" "}
          · Excel: save as CSV or upload .xlsx directly (first sheet).
        </p>
      </div>

      {state.errors.length > 0 ? (
        <div className="rounded-lg border border-amber-500/25 bg-amber-500/5 px-4 py-3">
          <p className="text-xs font-medium text-amber-200/90">
            Row messages ({state.errors.length})
          </p>
          <ul className="mt-2 max-h-40 list-inside list-disc space-y-1 overflow-y-auto text-xs text-amber-100/80">
            {state.errors.slice(0, 25).map((line, i) => (
              <li key={i}>{line}</li>
            ))}
            {state.errors.length > 25 ? (
              <li className="text-zinc-500">…</li>
            ) : null}
          </ul>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Importing…" : "Import clients"}
      </button>
    </form>
  );
}
