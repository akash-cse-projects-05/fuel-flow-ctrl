import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Search, Filter, MapPin, Phone, Star, MoreHorizontal, Truck } from "lucide-react";

export const Route = createFileRoute("/drivers")({
  component: DriversPage,
  head: () => ({
    meta: [
      { title: "Drivers — FuelOptiChain AI" },
      { name: "description", content: "Monitor and manage fleet drivers" },
    ],
  }),
});

const drivers = [
  { id: "DRV-001", name: "Marcus Chen", photo: "MC", vehicle: "Truck T-42", route: "Brooklyn → Bronx", status: "on-route", rating: 4.9, trips: 1842, phone: "+1 555-0142", fuel: "92%" },
  { id: "DRV-002", name: "Sarah Williams", photo: "SW", vehicle: "Van V-18", route: "Manhattan → Queens", status: "on-route", rating: 4.8, trips: 1523, phone: "+1 555-0198", fuel: "78%" },
  { id: "DRV-003", name: "James Rodriguez", photo: "JR", vehicle: "Truck T-15", route: "—", status: "available", rating: 4.7, trips: 967, phone: "+1 555-0234", fuel: "100%" },
  { id: "DRV-004", name: "Aisha Patel", photo: "AP", vehicle: "Car C-09", route: "Beverly Hills → Santa Monica", status: "on-route", rating: 5.0, trips: 2105, phone: "+1 555-0176", fuel: "65%" },
  { id: "DRV-005", name: "Viktor Petrov", photo: "VP", vehicle: "Trailer TR-03", route: "—", status: "off-duty", rating: 4.6, trips: 734, phone: "+1 555-0311", fuel: "45%" },
  { id: "DRV-006", name: "Lisa Chang", photo: "LC", vehicle: "Van V-22", route: "Chicago → Evanston", status: "on-route", rating: 4.9, trips: 1678, phone: "+1 555-0287", fuel: "81%" },
  { id: "DRV-007", name: "Tom Bradley", photo: "TB", vehicle: "Truck T-38", route: "—", status: "available", rating: 4.5, trips: 589, phone: "+1 555-0154", fuel: "95%" },
  { id: "DRV-008", name: "Nina Kowalski", photo: "NK", vehicle: "M-Cycle M-01", route: "Mitte → Kreuzberg", status: "on-route", rating: 4.8, trips: 432, phone: "+49 170-0043", fuel: "55%" },
];

function DriverStatus({ status }: { status: string }) {
  const cls =
    status === "on-route" ? "badge-transit" :
    status === "available" ? "badge-completed" :
    "badge-pending";
  return <span className={`badge-status ${cls}`}>{status.replace("-", " ")}</span>;
}

function DriversPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Drivers" value="92" change="+5" changeType="up" subtitle="this month" />
          <StatCard title="On Route" value="54" change="+12%" changeType="up" subtitle="active now" />
          <StatCard title="Avg Rating" value="4.8" change="+0.1" changeType="up" subtitle="this quarter" />
          <StatCard title="Off Duty" value="14" subtitle="scheduled breaks" />
        </div>

        <div className="dashboard-card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-foreground font-semibold text-lg">Driver Fleet</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Real-time driver status, assignments, and performance</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-surface rounded-lg px-3 py-1.5">
                <Search className="w-3.5 h-3.5 text-muted-foreground" />
                <input className="bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none w-40" placeholder="Search drivers..." />
              </div>
              <button className="p-2 rounded-lg bg-surface hover:bg-accent transition-colors">
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Driver</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Vehicle</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Current Route</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Status</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Rating</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Trips</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium">Fuel Level</th>
                  <th className="text-left py-2.5 text-xs text-muted-foreground font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {drivers.map((d) => (
                  <tr key={d.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-foreground text-xs font-semibold">{d.photo}</div>
                        <div>
                          <p className="text-foreground font-medium text-xs">{d.name}</p>
                          <p className="text-muted-foreground text-[10px]">{d.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5">
                        <Truck className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-foreground">{d.vehicle}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      {d.route !== "—" ? (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 text-primary" />
                          <span className="text-xs text-foreground">{d.route}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="py-3"><DriverStatus status={d.status} /></td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-primary fill-primary" />
                        <span className="text-xs text-foreground font-medium">{d.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 text-xs text-muted-foreground">{d.trips.toLocaleString()}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${parseInt(d.fuel) > 70 ? "bg-success" : parseInt(d.fuel) > 40 ? "bg-warning" : "bg-destructive"}`}
                            style={{ width: d.fuel }}
                          />
                        </div>
                        <span className="text-[10px] text-muted-foreground">{d.fuel}</span>
                      </div>
                    </td>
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
        </div>
      </div>
    </DashboardLayout>
  );
}
