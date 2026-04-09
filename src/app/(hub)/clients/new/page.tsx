import Link from "next/link";
import { ClientIntakeTabs } from "@/components/client-intake-tabs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add client · Agency Hub",
};

export default function NewClientPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <Link
          href="/clients"
          className="text-xs font-medium text-zinc-500 hover:text-zinc-300"
        >
          ← Client directory
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-50">
          Add clients
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Enter a single account or import many from a spreadsheet (CSV or
          Excel). Columns are matched flexibly (e.g. &quot;Client Name&quot;,
          &quot;Company&quot;).
        </p>
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <ClientIntakeTabs />
      </div>
    </div>
  );
}
