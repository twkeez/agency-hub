function Badge({
  label,
  active,
  tone,
}: {
  label: string;
  active: boolean;
  tone: "violet" | "sky" | "fuchsia";
}) {
  const tones = {
    violet: active
      ? "border-violet-500/40 bg-violet-500/15 text-violet-200"
      : "border-zinc-700/80 bg-zinc-900/50 text-zinc-600",
    sky: active
      ? "border-sky-500/40 bg-sky-500/15 text-sky-200"
      : "border-zinc-700/80 bg-zinc-900/50 text-zinc-600",
    fuchsia: active
      ? "border-fuchsia-500/40 bg-fuchsia-500/15 text-fuchsia-200"
      : "border-zinc-700/80 bg-zinc-900/50 text-zinc-600",
  };
  return (
    <span
      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${tones[tone]}`}
    >
      {label}
    </span>
  );
}

export function ServiceBadges({
  seo,
  ppc,
  smm,
}: {
  seo: boolean;
  ppc: boolean;
  smm: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <Badge label="SEO" active={seo} tone="violet" />
      <Badge label="PPC" active={ppc} tone="sky" />
      <Badge label="SMM" active={smm} tone="fuchsia" />
    </div>
  );
}
