import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "up" | "down";
  subtitle?: string;
}

export function StatCard({ title, value, change, changeType = "up", subtitle }: StatCardProps) {
  return (
    <div className="dashboard-card flex flex-col gap-2">
      <p className="stat-label">{title}</p>
      <p className="stat-value">{value}</p>
      <div className="flex items-center gap-2">
        {change && (
          <span className={`flex items-center gap-0.5 text-xs font-medium ${changeType === "up" ? "text-success" : "text-destructive"}`}>
            {changeType === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {change}
          </span>
        )}
        {subtitle && <span className="text-[10px] text-muted-foreground">{subtitle}</span>}
      </div>
    </div>
  );
}
