import { Truck, CarFront, Bike, ArrowUpRight } from "lucide-react";

const fleetData = [
  { icon: Truck, label: "Truck", count: 42, percent: 84 },
  { icon: CarFront, label: "Van", count: 23, percent: 60 },
  { icon: CarFront, label: "Car", count: 15, percent: 40 },
  { icon: Truck, label: "Trailer", count: 9, percent: 30 },
  { icon: Bike, label: "M-Cycle", count: 3, percent: 10 },
];

export function FleetDistribution() {
  return (
    <div className="dashboard-card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-foreground font-semibold text-sm">Fleet distribution by type</h3>
        <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
      </div>

      <div className="flex flex-col gap-3">
        {fleetData.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <item.icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-foreground w-16">{item.label}</span>
            <span className="text-xs text-muted-foreground w-6 text-right">{item.count}</span>
            <div className="flex-1 flex items-center gap-2">
              <div className="flex-1 h-2 bg-muted rounded-sm overflow-hidden">
                <div
                  className="h-full rounded-sm bg-primary transition-all"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
              <span className="text-[10px] text-muted-foreground w-8 text-right">{item.percent}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
