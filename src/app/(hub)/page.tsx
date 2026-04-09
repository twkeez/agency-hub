import Link from "next/link";
import { AiAlertFeed } from "@/components/ai-alert-feed";
import { HealthIndicator } from "@/components/health-indicator";
import { ServiceBadges } from "@/components/service-badges";
import { getAiAlerts, getClients } from "@/lib/queries/clients";
import type { HealthStatus } from "@/types/database";
import { ArrowRight } from "lucide-react";

function healthCounts(clients: { health_status: HealthStatus }[]) {
  return clients.reduce(
    (acc, c) => {
      acc[c.health_status] += 1;
      return acc;
    },
    { green: 0, yellow: 0, red: 0 } as Record<HealthStatus, number>,
  );
}

export default async function DashboardPage() {
  const [clients, alerts] = await Promise.all([
    getClients(),
    getAiAlerts(),
  ]);
  const counts = healthCounts(clients);

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
          Intelligence overview
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-zinc-500">
          Live portfolio health and AI alerts. Drill into any client for tasks,
          integrations, and repository notes.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {(
          [
            ["green", "Healthy", counts.green],
            ["yellow", "Watch", counts.yellow],
            ["red", "Attention", counts.red],
          ] as const
        ).map(([status, label, n]) => (
          <div
            key={status}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
          >
            <div className="flex items-center gap-2">
              <HealthIndicator status={status} />
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                {label}
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold tabular-nums text-zinc-100">
              {n}
            </p>
            <p className="mt-1 text-xs text-zinc-500">Active clients</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <AiAlertFeed alerts={alerts} />
        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <h2 className="text-sm font-semibold text-zinc-100">{`Clients (${clients.length})`}</h2>
          <p className="mb-4 text-xs text-zinc-500">
            Quick links to client repositories.
          </p>
          <ul className="divide-y divide-zinc-800/80">
            {clients.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/clients/${c.slug}`}
                  className="flex items-center justify-between gap-4 py-3 transition hover:bg-zinc-900/50"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <HealthIndicator status={c.health_status} />
                    <span className="truncate font-medium text-zinc-200">
                      {c.client_name}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3">
                    <ServiceBadges
                      seo={c.seo_active}
                      ppc={c.ppc_active}
                      smm={c.smm_active}
                    />
                    <ArrowRight className="h-4 w-4 text-zinc-600" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
