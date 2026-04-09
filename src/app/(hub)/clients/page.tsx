import Link from "next/link";
import { HealthIndicator } from "@/components/health-indicator";
import { ServiceBadges } from "@/components/service-badges";
import { getClients } from "@/lib/queries/clients";
import { ExternalLink, Plus } from "lucide-react";

export default async function ClientsDirectoryPage() {
  const clients = await getClients();

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
            Client directory
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Current accounts — each profile is a repository for that client&apos;s
            data and intelligence.
          </p>
        </div>
        <Link
          href="/clients/new"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add client
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-zinc-900/40 text-xs font-medium uppercase tracking-wider text-zinc-500">
              <th className="px-5 py-3">Health</th>
              <th className="px-5 py-3">Client</th>
              <th className="px-5 py-3">Services</th>
              <th className="hidden px-5 py-3 md:table-cell">Website</th>
              <th className="hidden px-5 py-3 lg:table-cell">Manager</th>
              <th className="px-5 py-3"> </th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr
                key={c.id}
                className="border-b border-zinc-800/60 hover:bg-zinc-900/35"
              >
                <td className="px-5 py-4 align-middle">
                  <HealthIndicator status={c.health_status} />
                </td>
                <td className="px-5 py-4 align-middle">
                  <Link
                    href={`/clients/${c.slug}`}
                    className="font-medium text-zinc-100 hover:text-indigo-300"
                  >
                    {c.client_name}
                  </Link>
                </td>
                <td className="px-5 py-4 align-middle">
                  <ServiceBadges
                    seo={c.seo_active}
                    ppc={c.ppc_active}
                    smm={c.smm_active}
                  />
                </td>
                <td className="hidden px-5 py-4 align-middle md:table-cell">
                  {c.website ? (
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200"
                    >
                      <span className="max-w-[180px] truncate">
                        {c.website.replace(/^https?:\/\//, "")}
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
                    </a>
                  ) : (
                    <span className="text-zinc-600">—</span>
                  )}
                </td>
                <td className="hidden px-5 py-4 align-middle text-zinc-500 lg:table-cell">
                  {c.account_manager ?? "—"}
                </td>
                <td className="px-5 py-4 align-middle text-right">
                  <Link
                    href={`/clients/${c.slug}`}
                    className="text-xs font-medium text-indigo-400 hover:text-indigo-300"
                  >
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
