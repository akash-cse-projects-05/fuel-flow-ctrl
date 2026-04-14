import { Package, Pill, FileText, UtensilsCrossed, ArrowUpRight } from "lucide-react";

const categories = [
  { icon: Package, label: "Electronics", weight: "245kg", color: "text-chart-1" },
  { icon: Pill, label: "Medical", weight: "188kg", color: "text-chart-2" },
  { icon: FileText, label: "Documents", weight: "47kg", color: "text-chart-3" },
  { icon: UtensilsCrossed, label: "Food", weight: "121kg", color: "text-chart-4" },
];

export function DeliveryProgress() {
  const progress = 56;

  return (
    <div className="dashboard-card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-foreground font-semibold text-sm">Today's Delivery Progress</h3>
        <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <div key={cat.label} className="flex items-center gap-1.5 bg-surface rounded-full px-3 py-1.5">
            <cat.icon className={`w-3.5 h-3.5 ${cat.color}`} />
            <span className="text-xs text-foreground font-medium">{cat.label}</span>
            <span className="text-xs text-muted-foreground">{cat.weight}</span>
          </div>
        ))}
      </div>

      <div className="mt-2">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-1 progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="bg-surface-elevated rounded-full px-2.5 py-1 text-xs font-semibold text-foreground">
            {progress}%
          </div>
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>0%</span>
          <span>100%</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">560 kg / 1,000 kg daily goal ({progress}%)</p>
      </div>
    </div>
  );
}
