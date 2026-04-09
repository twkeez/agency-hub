import Link from "next/link";
import { SidebarNav } from "@/components/sidebar-nav";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 w-56 border-r border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex h-14 items-center border-b border-[var(--color-border-subtle)] px-4">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            <span className="text-indigo-400">Agency</span>
            <span className="text-zinc-100"> Hub</span>
          </Link>
        </div>
        <SidebarNav />
        <div className="absolute bottom-0 left-0 right-0 border-t border-[var(--color-border-subtle)] p-4">
          <p className="text-[10px] leading-relaxed text-zinc-600">
            Current client repository & intelligence — not a sales CRM.
          </p>
        </div>
      </aside>
      <div className="flex min-h-screen flex-1 flex-col pl-56">
        <header className="sticky top-0 z-30 flex h-14 items-center border-b border-[var(--color-border)] bg-[var(--color-background)]/90 px-8 backdrop-blur-md">
          <span className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            At-a-glance
          </span>
        </header>
        <main className="flex-1 px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
