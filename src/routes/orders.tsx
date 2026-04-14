import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Package, MapPin, Clock, AlertTriangle, Search, Filter, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/orders")({
  component: OrdersPage,
  head: () => ({
    meta: [
      { title: "Orders — FuelOptiChain AI" },
      { name: "description", content: "Manage and track all delivery orders" },
    ],
  }),
});

const orders = [
  { id: "#AB045861", customer: "TNA Groups", type: "Electronics", origin: "Brooklyn, NY", destination: "South Bronx, NY", weight: "1,200 kg", cost: "$2,450", eta: "12 Sep, 2025", status: "in-transit", priority: "high" },
  { id: "#BC022341", customer: "Gravitas LLC", type: "Logistics", origin: "Manhattan, NY", destination: "Queens, NY", weight: "650 kg", cost: "$1,120", eta: "14 Oct, 2025", status: "pending", priority: "medium" },
  { id: "#AB045863", customer: "BVI GROUP", type: "Telecom", origin: "Beverly Hills, CA", destination: "Santa Monica, CA", weight: "1,352 kg", cost: "$3,890", eta: "25 Oct, 2025", status: "assigned", priority: "high" },
  { id: "#CD098712", customer: "MEGAONE", type: "Retail", origin: "Mitte, Berlin", destination: "Kreuzberg, Berlin", weight: "45 kg", cost: "$280", eta: "05 Oct, 2025", status: "completed", priority: "low" },
  { id: "#EF034521", customer: "Apex Corp", type: "Medical", origin: "Chicago, IL", destination: "Evanston, IL", weight: "320 kg", cost: "$1,560", eta: "18 Nov, 2025", status: "in-transit", priority: "critical" },
  { id: "#GH078934", customer: "Nova Industries", type: "Food", origin: "Houston, TX", destination: "Dallas, TX", weight: "890 kg", cost: "$2,100", eta: "22 Nov, 2025", status: "pending", priority: "medium" },
  { id: "#IJ012345", customer: "Quantum Labs", type: "Documents", origin: "San Jose, CA", destination: "Oakland, CA", weight: "12 kg", cost: "$95", eta: "01 Dec, 2025", status: "completed", priority: "low" },
  { id: "#KL056789", customer: "Atlas Freight", type: "Machinery", origin: "Detroit, MI", destination: "Toledo, OH", weight: "4,500 kg", cost: "$8,200", eta: "10 Dec, 2025", status: "assigned", priority: "high" },
];

const tabs = ["All", "Pending", "In Transit", "Assigned", "Completed"];

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "assigned" ? "badge-active" :
    status === "pending" ? "badge-pending" :
    status === "in-transit" ? "badge-transit" :
    "badge-completed";
  return <span className={`badge-status ${cls}`}>{status.replace("-", " ")}</span>;
}

function PriorityDot({ priority }: { priority: string }) {
  const color =
    priority === "critical" ? "bg-destructive" :
    priority === "high" ? "bg-warning" :
    priority === "medium" ? "bg-chart-3" :
    "bg-muted-foreground";
  return <span className={`inline-block w-2 h-2 rounded-full ${color}`} />;
}

function OrdersPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-5">
        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Orders" value="1,284" change="+12.5%" changeType="up" subtitle="vs last month" />
          <StatCard title="In Transit" value="342" change="+8.2%" changeType="up" subtitle="active now" />
          <StatCard title="Avg Delivery Time" value="4.2h" change="-15%" changeType="up" subtitle="improved" />
          <StatCard title="Failed Deliveries" value="23" change="+3" changeType="down" subtitle="this week" />
        </div>

        {/* Orders table */}
        <div className="dashboard-card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-foreground font-semibold text-lg">All Orders</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Manage and track delivery orders across all routes</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-surface rounded-lg px-3 py-1.5">
                <Search className="w-3.5 h-3.5 text-muted-foreground" />
                <input className="bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none w-40" placeholder="Search orders..." />
              </div>
              <button className="p-2 rounded-lg bg-surface hover:bg-accent transition-colors">
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1 mb-4">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                  i === 0 ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Priority</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Order ID</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Customer</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Route</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Weight</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Est. Cost</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">ETA</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Status</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-3"><PriorityDot priority={order.priority} /></td>
                    <td className="py-3">
                      <span className="text-foreground font-mono font-medium text-xs">{order.id}</span>
                    </td>
                    <td className="py-3">
                      <p className="text-foreground font-medium text-xs">{order.customer}</p>
                      <p className="text-muted-foreground text-[10px]">{order.type}</p>
                    </td>
                    <td className="py-3">
                      <div className="flex items-start gap-1.5">
                        <div className="flex flex-col items-center mt-1">
                          <div className="w-1.5 h-1.5 rounded-full border border-muted-foreground" />
                          <div className="w-px h-3 bg-border" />
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </div>
                        <div>
                          <p className="text-foreground text-xs">{order.origin}</p>
                          <p className="text-muted-foreground text-[10px]">{order.destination}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-xs text-foreground">{order.weight}</td>
                    <td className="py-3 text-xs text-foreground font-medium">{order.cost}</td>
                    <td className="py-3 text-xs text-muted-foreground">{order.eta}</td>
                    <td className="py-3"><StatusBadge status={order.status} /></td>
                    <td className="py-3">
                      <button className="p-1 rounded hover:bg-accent transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">Showing 1-8 of 1,284 orders</p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, "...", 161].map((p, i) => (
                <button key={i} className={`w-7 h-7 rounded text-xs transition-colors ${p === 1 ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
