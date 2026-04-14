import { TopNav } from "@/components/dashboard/TopNav";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="p-4 lg:p-6">{children}</main>
    </div>
  );
}
