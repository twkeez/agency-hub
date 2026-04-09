import type { ComponentType } from "react";
import { BarChart3, Search, Megaphone } from "lucide-react";

function Card({
  icon: Icon,
  name,
  description,
}: {
  icon: ComponentType<{ className?: string }>;
  name: string;
  description: string;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800 text-zinc-300">
            <Icon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">{name}</h3>
            <p className="text-xs text-zinc-500">{description}</p>
          </div>
        </div>
        <span className="shrink-0 rounded-md bg-zinc-800 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-zinc-500">
          Phase 1
        </span>
      </div>
      <button
        type="button"
        disabled
        className="mt-auto w-full cursor-not-allowed rounded-lg border border-zinc-700/80 bg-zinc-900/50 py-2 text-xs font-medium text-zinc-500"
      >
        Connect (coming soon)
      </button>
    </div>
  );
}

export function IntegrationHub() {
  return (
    <section>
      <h2 className="mb-1 text-sm font-semibold text-zinc-100">
        Integration hub
      </h2>
      <p className="mb-4 text-xs text-zinc-500">
        OAuth and API tokens will land here. Placeholders mirror the eventual
        Google surfaces.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card
          icon={Megaphone}
          name="Google Ads"
          description="Campaigns, spend, and auction signals."
        />
        <Card
          icon={BarChart3}
          name="Google Analytics"
          description="Traffic, engagement, and conversion paths."
        />
        <Card
          icon={Search}
          name="Search Console"
          description="Queries, coverage, and experience metrics."
        />
      </div>
    </section>
  );
}
