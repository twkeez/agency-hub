import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AiAlertFeed } from "@/components/ai-alert-feed";
import { HealthIndicator } from "@/components/health-indicator";
import { IntegrationHub } from "@/components/integration-hub";
import { ServiceBadges } from "@/components/service-badges";
import {
  getAiAlerts,
  getClientBySlug,
  getTasksForClient,
} from "@/lib/queries/clients";
import { ExternalLink } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const client = await getClientBySlug(slug);
  if (!client) return { title: "Client" };
  return { title: `${client.client_name} · Agency Hub` };
}

export default async function ClientDetailPage({ params }: Props) {
  const { slug } = await params;
  const client = await getClientBySlug(slug);
  if (!client) notFound();

  const [tasks, alerts] = await Promise.all([
    getTasksForClient(client.id),
    getAiAlerts({ clientId: client.id }),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <div>
        <Link
          href="/clients"
          className="text-xs font-medium text-zinc-500 hover:text-zinc-300"
        >
          ← Client directory
        </Link>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <HealthIndicator status={client.health_status} showLabel />
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
                {client.client_name}
              </h1>
            </div>
            <p className="mt-2 text-sm text-zinc-500">
              Repository for this account — tasks, integrations, and alerts.
            </p>
          </div>
          <ServiceBadges
            seo={client.seo_active}
            ppc={client.ppc_active}
            smm={client.smm_active}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold text-zinc-100">Profile</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                Website
              </dt>
              <dd className="mt-1">
                {client.website ? (
                  <a
                    href={client.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300"
                  >
                    {client.website}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-zinc-600">—</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                Primary contact
              </dt>
              <dd className="mt-1 text-sm text-zinc-300">
                {client.primary_contact ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                Email
              </dt>
              <dd className="mt-1 text-sm text-zinc-300">
                {client.contact_email ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                Phone
              </dt>
              <dd className="mt-1 text-sm text-zinc-300">
                {client.contact_phone ?? "—"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                Account manager
              </dt>
              <dd className="mt-1 text-sm text-zinc-300">
                {client.account_manager ?? "—"}
              </dd>
            </div>
            {client.notes ? (
              <div className="sm:col-span-2">
                <dt className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                  Notes
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-400">
                  {client.notes}
                </dd>
              </div>
            ) : null}
          </dl>
        </section>

        <AiAlertFeed
          title="AI Intelligence Alerts"
          alerts={alerts}
          emptyHint="No alerts yet for this client."
        />
      </div>

      <IntegrationHub />

      <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <h2 className="text-sm font-semibold text-zinc-100">
          Tasks & action items
        </h2>
        <p className="mt-1 text-xs text-zinc-500">
          Pulled from your task import: <code className="text-zinc-400">Task</code>{" "}
          and <code className="text-zinc-400">Status</code> fields.
        </p>
        {tasks.length === 0 ? (
          <p className="mt-6 text-sm text-zinc-500">No tasks for this client.</p>
        ) : (
          <ul className="mt-4 divide-y divide-zinc-800/80">
            {tasks.map((t) => (
              <li key={t.id} className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0">
                <span className="font-medium text-zinc-200">{t.task}</span>
                <span className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-zinc-300">
                    {t.status}
                  </span>
                  {t.priority ? (
                    <span className="text-zinc-500">{t.priority}</span>
                  ) : null}
                  {t.due_date ? (
                    <span className="text-zinc-500">
                      Due {t.due_date}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
