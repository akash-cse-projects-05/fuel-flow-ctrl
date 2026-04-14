import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight, CreditCard, Receipt, Wallet } from "lucide-react";

export const Route = createFileRoute("/finance")({
  component: FinancePage,
  head: () => ({
    meta: [
      { title: "Finance — FuelOptiChain AI" },
      { name: "description", content: "Financial overview, fuel costs, and revenue analytics" },
    ],
  }),
});

const transactions = [
  { id: "TXN-8901", desc: "Fuel Purchase — Station #42 Brooklyn", type: "expense", amount: "-$1,245.00", date: "12 Sep, 2025", category: "Fuel" },
  { id: "TXN-8902", desc: "Delivery Payment — TNA Groups #AB045861", type: "income", amount: "+$3,890.00", date: "12 Sep, 2025", category: "Revenue" },
  { id: "TXN-8903", desc: "Vehicle Maintenance — Truck T-15", type: "expense", amount: "-$680.00", date: "11 Sep, 2025", category: "Maintenance" },
  { id: "TXN-8904", desc: "Insurance Premium — Q3 Fleet Coverage", type: "expense", amount: "-$12,400.00", date: "10 Sep, 2025", category: "Insurance" },
  { id: "TXN-8905", desc: "Delivery Payment — Gravitas LLC #BC022341", type: "income", amount: "+$1,120.00", date: "10 Sep, 2025", category: "Revenue" },
  { id: "TXN-8906", desc: "Toll Charges — Interstate I-95", type: "expense", amount: "-$342.50", date: "09 Sep, 2025", category: "Tolls" },
  { id: "TXN-8907", desc: "Delivery Payment — BVI GROUP #AB045863", type: "income", amount: "+$5,200.00", date: "09 Sep, 2025", category: "Revenue" },
  { id: "TXN-8908", desc: "Driver Payroll — September Week 1", type: "expense", amount: "-$28,500.00", date: "08 Sep, 2025", category: "Payroll" },
];

const monthlyData = [
  { month: "Jan", revenue: 65, expenses: 45 },
  { month: "Feb", revenue: 72, expenses: 48 },
  { month: "Mar", revenue: 68, expenses: 52 },
  { month: "Apr", revenue: 85, expenses: 50 },
  { month: "May", revenue: 78, expenses: 55 },
  { month: "Jun", revenue: 92, expenses: 52 },
  { month: "Jul", revenue: 88, expenses: 58 },
  { month: "Aug", revenue: 95, expenses: 54 },
  { month: "Sep", revenue: 82, expenses: 49 },
];

const costBreakdown = [
  { label: "Fuel", percent: 38, color: "bg-primary" },
  { label: "Payroll", percent: 28, color: "bg-chart-2" },
  { label: "Maintenance", percent: 15, color: "bg-chart-4" },
  { label: "Insurance", percent: 12, color: "bg-chart-3" },
  { label: "Tolls & Other", percent: 7, color: "bg-muted-foreground" },
];

function FinancePage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Monthly Revenue" value="$284.5K" change="+18.2%" changeType="up" subtitle="vs last month" />
          <StatCard title="Monthly Expenses" value="$198.3K" change="-4.6%" changeType="up" subtitle="reduced" />
          <StatCard title="Net Profit" value="$86.2K" change="+32%" changeType="up" subtitle="margin improved" />
          <StatCard title="Fuel Cost / km" value="$0.42" change="-8%" changeType="up" subtitle="optimized" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Revenue vs Expenses Chart */}
          <div className="lg:col-span-2 dashboard-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-foreground font-semibold text-sm">Revenue vs Expenses</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">Monthly comparison — 2025</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex items-end gap-2 h-40">
              {monthlyData.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-0.5 items-end justify-center" style={{ height: "120px" }}>
                    <div className="w-2.5 rounded-t bg-success/70 transition-all" style={{ height: `${d.revenue}%` }} />
                    <div className="w-2.5 rounded-t bg-destructive/50 transition-all" style={{ height: `${d.expenses}%` }} />
                  </div>
                  <span className="text-[9px] text-muted-foreground">{d.month}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-success/70" />
                <span className="text-[10px] text-muted-foreground">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-destructive/50" />
                <span className="text-[10px] text-muted-foreground">Expenses</span>
              </div>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="dashboard-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-foreground font-semibold text-sm">Cost Breakdown</h3>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex flex-col gap-3">
              {costBreakdown.map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span className="text-xs text-foreground">{item.label}</span>
                    <span className="text-xs text-muted-foreground">{item.percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">Total monthly expenses</p>
              <p className="text-xl font-bold text-foreground">$198,340</p>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="dashboard-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-foreground font-semibold text-lg">Recent Transactions</h2>
              <p className="text-xs text-muted-foreground mt-0.5">All financial activity across fleet operations</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Transaction</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Category</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Date</th>
                  <th className="text-right py-2.5 text-xs text-muted-foreground font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${t.type === "income" ? "bg-success/15" : "bg-destructive/15"}`}>
                          {t.type === "income" ? <TrendingUp className="w-3.5 h-3.5 text-success" /> : <TrendingDown className="w-3.5 h-3.5 text-destructive" />}
                        </div>
                        <div>
                          <p className="text-foreground font-medium text-xs">{t.desc}</p>
                          <p className="text-muted-foreground text-[10px]">{t.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-xs text-muted-foreground">{t.category}</td>
                    <td className="py-3 text-xs text-muted-foreground">{t.date}</td>
                    <td className={`py-3 text-xs font-semibold text-right ${t.type === "income" ? "text-success" : "text-destructive"}`}>
                      {t.amount}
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
