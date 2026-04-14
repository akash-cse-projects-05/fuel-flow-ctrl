import { Fuel, TrendingUp, ArrowUpRight } from "lucide-react";

export function FuelUsage() {
  return (
    <div className="dashboard-card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-foreground font-semibold text-sm">Fuel Usage & Cost</h3>
        <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="stat-label">Average Fuel Efficiency</p>
          <p className="stat-value mt-1">7.4 <span className="text-lg font-medium text-muted-foreground">L</span></p>
          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-1 rounded-full" style={{ width: "78%" }} />
              </div>
              <span className="text-[10px] text-muted-foreground whitespace-nowrap">78% Diesel</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-2 rounded-full" style={{ width: "62%" }} />
              </div>
              <span className="text-[10px] text-muted-foreground whitespace-nowrap">62% Gasoline</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="stat-label">Total Cost</p>
          <p className="text-2xl font-bold text-foreground mt-1">$21.4k</p>
          <div className="flex items-center justify-end gap-1 mt-2">
            <TrendingUp className="w-3 h-3 text-success" />
            <span className="text-xs text-success font-medium">+6%</span>
            <span className="text-[10px] text-muted-foreground ml-1">Last month</span>
          </div>
        </div>
      </div>

      {/* Mini sparkline chart */}
      <div className="h-12 flex items-end gap-0.5">
        {[35, 45, 30, 55, 65, 50, 70, 60, 75, 55, 80, 65, 70, 85, 60, 75, 90, 70, 65, 80].map((v, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-primary/30 hover:bg-primary/60 transition-colors"
            style={{ height: `${v}%` }}
          />
        ))}
      </div>
    </div>
  );
}
