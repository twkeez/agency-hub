import { DashboardShell } from "@/components/dashboard-shell";

export default function HubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
