import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { ArrowUpRight, Fuel, Route as RouteIcon, Clock, Zap, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/analytics")({
  component: AnalyticsPage,
  head: () => ({
    meta: [
      { title: "Analytics — FuelOptiChain AI" },
      { name: "description", content: "AI-powered analytics, demand prediction, and fuel optimization insights" },
    ],
  }),
});

const fuelTrend = [42, 38, 45, 40, 35, 48, 42, 38, 52, 45, 40, 36, 50, 44, 38, 42, 46, 40, 35, 48, 42, 38, 44, 40];
const demandData = [
  { day: "Mon", actual: 78, predicted: 82 },
  { day: "Tue", actual: 85, predicted: 80 },
  { day: "Wed", actual: 72, predicted: 75 },
  { day: "Thu", actual: 90, predicted: 88 },
  { day: "Fri", actual: 95, predicted: 92 },
  { day: "Sat", actual: 65, predicted: 68 },
  { day: "Sun", actual: 45, predicted: 50 },
];

const routeEfficiency = [
  { route: "Brooklyn → Bronx", distance: "18.4 km", fuelUsed: "5.2 L", cost: "$8.40", efficiency: 92, savings: "$1.20" },
  { route: "Manhattan → Queens", distance: "22.1 km", fuelUsed: "6.8 L", cost: "$10.90", efficiency: 87, savings: "$0.80" },
  { route: "Beverly Hills → Santa Monica", distance: "14.6 km", fuelUsed: "3.9 L", cost: "$6.30", efficiency: 95, savings: "$2.10" },
  { route: "Chicago → Evanston", distance: "20.8 km", fuelUsed: "7.1 L", cost: "$11.40", efficiency: 78, savings: "$0.40" },
  { route: "Mitte → Kreuzberg", distance: "8.2 km", fuelUsed: "1.8 L", cost: "$2.90", efficiency: 98, savings: "$0.60" },
  { route: "Houston → Dallas", distance: "385 km", fuelUsed: "42.5 L", cost: "$68.00", efficiency: 84, savings: "$12.50" },
];

const aiInsights = [
  { title: "Peak Demand Alert", desc: "Thursday delivery demand predicted to increase 22% — recommend 8 additional vehicles", type: "warning" },
  { title: "Fuel Price Opportunity", desc: "Station #18 Brooklyn offering $0.12/L below average — recommend bulk refueling", type: "success" },
  { title: "Route Optimization", desc: "Rerouting I-95 corridor saves estimated $340/week in fuel and toll costs", type: "info" },
  { title: "Maintenance Prediction", desc: "Truck T-38 engine analysis suggests service needed within 2,000 km", type: "warning" },
];

function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Fuel Efficiency Score" value="87.4" change="+3.2" changeType="up" subtitle="AI optimized" />
          <StatCard title="Routes Optimized" value="1,842" change="+245" changeType="up" subtitle="this month" />
          <StatCard title="Cost Savings" value="$42.8K" change="+28%" changeType="up" subtitle="vs manual routing" />
          <StatCard title="Prediction Accuracy" value="94.2%" change="+1.8%" changeType="up" subtitle="ML model v3.2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Fuel Consumption Trend */}
          <div className="dashboard-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-foreground font-semibold text-sm">Fuel Consumption Trend</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">Average L/100km over 24 hours</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="h-32 flex items-end gap-[3px]">
              {fuelTrend.map((v, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-primary/40 hover:bg-primary/70 transition-colors"
                  style={{ height: `${v * 2}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[9px] text-muted-foreground">00:00</span>
              <span className="text-[9px] text-muted-foreground">06:00</span>
              <span className="text-[9px] text-muted-foreground">12:00</span>
              <span className="text-[9px] text-muted-foreground">18:00</span>
              <span className="text-[9px] text-muted-foreground">23:00</span>
            </div>
          </div>

          {/* Demand Prediction */}
          <div className="dashboard-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-foreground font-semibold text-sm">Demand Prediction</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">Actual vs AI predicted — weekly</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="h-32 flex items-end gap-2">
              {demandData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-0.5 items-end justify-center" style={{ height: "110px" }}>
                    <div className="w-3 rounded-t bg-chart-2/70" style={{ height: `${d.actual}%` }} />
                    <div className="w-3 rounded-t bg-primary/40 border border-primary/60 border-b-0" style={{ height: `${d.predicted}%` }} />
                  </div>
                  <span className="text-[9px] text-muted-foreground">{d.day}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-chart-2/70" />
                <span className="text-[10px] text-muted-foreground">Actual</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-primary/40 border border-primary/60" />
                <span className="text-[10px] text-muted-foreground">Predicted</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="dashboard-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <h3 className="text-foreground font-semibold text-sm">AI Insights & Recommendations</h3>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {aiInsights.map((insight, i) => (
              <div key={i} className={`rounded-lg border p-3 ${
                insight.type === "warning" ? "border-warning/30 bg-warning/5" :
                insight.type === "success" ? "border-success/30 bg-success/5" :
                "border-chart-3/30 bg-chart-3/5"
              }`}>
                <p className="text-xs font-semibold text-foreground">{insight.title}</p>
                <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{insight.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Route Efficiency Table */}
        <div className="dashboard-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-foreground font-semibold text-lg">Route Efficiency Analysis</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Fuel cost per route with AI-optimized savings</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Route</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Distance</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Fuel Used</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Est. Cost</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Efficiency</th>
                  <th className="text-right py-2.5 text-xs text-muted-foreground font-medium">AI Savings</th>
                </tr>
              </thead>
              <tbody>
                {routeEfficiency.map((r) => (
                  <tr key={r.route} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-1.5">
                        <RouteIcon className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs text-foreground font-medium">{r.route}</span>
                      </div>
                    </td>
                    <td className="py-3 text-xs text-muted-foreground">{r.distance}</td>
                    <td className="py-3 text-xs text-foreground">{r.fuelUsed}</td>
                    <td className="py-3 text-xs text-foreground font-medium">{r.cost}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${r.efficiency > 90 ? "bg-success" : r.efficiency > 80 ? "bg-primary" : "bg-warning"}`}
                            style={{ width: `${r.efficiency}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-muted-foreground">{r.efficiency}%</span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <span className="text-xs text-success font-semibold">{r.savings}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
