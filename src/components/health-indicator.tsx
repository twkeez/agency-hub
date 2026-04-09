import type { HealthStatus } from "@/types/database";

const styles: Record<HealthStatus, string> = {
  green: "bg-emerald-500 shadow-[0_0_12px_rgba(34,197,94,0.45)]",
  yellow: "bg-amber-400 shadow-[0_0_12px_rgba(234,179,8,0.4)]",
  red: "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.45)]",
};

const labels: Record<HealthStatus, string> = {
  green: "Healthy",
  yellow: "Watch",
  red: "Attention",
};

export function HealthIndicator({
  status,
  showLabel = false,
}: {
  status: HealthStatus;
  showLabel?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${styles[status]}`}
        title={labels[status]}
        aria-label={labels[status]}
      />
      {showLabel ? (
        <span className="text-xs font-medium text-zinc-400">{labels[status]}</span>
      ) : null}
    </span>
  );
}
