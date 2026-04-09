import type { AiAlertRow } from "@/types/database";
import { Sparkles } from "lucide-react";

const severityStyles = {
  info: "border-zinc-700/80 bg-zinc-900/40 text-zinc-300",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-100",
  critical: "border-red-500/35 bg-red-500/10 text-red-100",
};

export function AiAlertFeed({
  title = "AI Intelligence Alerts",
  alerts,
  emptyHint = "Connect Google integrations to generate automated insights.",
}: {
  title?: string;
  alerts: AiAlertRow[];
  emptyHint?: string;
}) {
  return (
    <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
          <Sparkles className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-zinc-100">
            {title}
          </h2>
          <p className="text-xs text-zinc-500">
            Automated signals from Ads, Analytics, and Search Console (Phase 1:
            placeholders).
          </p>
        </div>
      </div>
      {alerts.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-700/60 bg-zinc-950/40 px-4 py-8 text-center text-sm text-zinc-500">
          {emptyHint}
        </p>
      ) : (
        <ul className="space-y-3">
          {alerts.map((a) => (
            <li
              key={a.id}
              className={`rounded-lg border px-4 py-3 text-sm ${severityStyles[a.severity]}`}
            >
              <p className="font-medium text-zinc-100">{a.title}</p>
              {a.body ? (
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {a.body}
                </p>
              ) : null}
              <p className="mt-2 text-[10px] uppercase tracking-wider text-zinc-600">
                {new Date(a.created_at).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
