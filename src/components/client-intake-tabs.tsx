"use client";

import { useState } from "react";
import { AddClientForm } from "@/components/add-client-form";
import { BulkClientUpload } from "@/components/bulk-client-upload";

type Tab = "manual" | "bulk";

export function ClientIntakeTabs() {
  const [tab, setTab] = useState<Tab>("manual");

  return (
    <div>
      <div className="mb-6 flex gap-1 rounded-lg border border-zinc-800 bg-zinc-950/50 p-1">
        <button
          type="button"
          onClick={() => setTab("manual")}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition ${
            tab === "manual"
              ? "bg-indigo-600 text-white"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Add one client
        </button>
        <button
          type="button"
          onClick={() => setTab("bulk")}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition ${
            tab === "bulk"
              ? "bg-indigo-600 text-white"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Bulk upload
        </button>
      </div>

      {tab === "manual" ? (
        <AddClientForm />
      ) : (
        <BulkClientUpload />
      )}
    </div>
  );
}
