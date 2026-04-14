const tabs = ["All", "Pending", "Responded", "Assigned", "Completed"];

const orders = [
  {
    id: "#AB045861",
    customer: "TNA Groups",
    type: "Electronics",
    routeFrom: "Brooklyn, New York",
    routeTo: "South Bronx, New York",
    weight: "1,200 kg",
    eta: "12 Sep, 2025",
    status: "assigned",
  },
  {
    id: "#BC022341",
    customer: "Gravitas LLC",
    type: "Logistics",
    routeFrom: "Manhattan, New York",
    routeTo: "Queens, New York",
    weight: "650 kg",
    eta: "14 Oct, 2025",
    status: "pending",
  },
  {
    id: "#AB045863",
    customer: "BVI GROUP",
    type: "Telecom",
    routeFrom: "Beverly Hills, Los Angeles",
    routeTo: "Santa Monica, Los Angeles",
    weight: "1,352 kg",
    eta: "25 Oct, 2025",
    status: "transit",
  },
  {
    id: "#CD098712",
    customer: "MEGAONE",
    type: "Retail",
    routeFrom: "Mitte, Berlin",
    routeTo: "Kreuzberg, Berlin",
    weight: "45 kg",
    eta: "05 Oct, 2025",
    status: "completed",
  },
];

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "assigned" ? "badge-active" :
    status === "pending" ? "badge-pending" :
    status === "transit" ? "badge-transit" :
    "badge-completed";
  return <span className={`badge-status ${cls}`}>{status}</span>;
}

export function OrdersTable() {
  return (
    <div className="dashboard-card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-foreground font-semibold text-base">Orders</h3>
        <div className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                tab === "Assigned"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 text-xs text-muted-foreground font-medium">Order ID</th>
              <th className="text-left py-2 text-xs text-muted-foreground font-medium">Customer</th>
              <th className="text-left py-2 text-xs text-muted-foreground font-medium">Route</th>
              <th className="text-left py-2 text-xs text-muted-foreground font-medium">Weight</th>
              <th className="text-left py-2 text-xs text-muted-foreground font-medium">ETA</th>
              <th className="text-left py-2 text-xs text-muted-foreground font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                <td className="py-3">
                  <span className="text-foreground font-mono font-medium">{order.id}</span>
                </td>
                <td className="py-3">
                  <p className="text-foreground font-medium text-xs">{order.customer}</p>
                  <p className="text-muted-foreground text-[10px]">{order.type}</p>
                </td>
                <td className="py-3">
                  <p className="text-foreground text-xs">○ {order.routeFrom}</p>
                  <p className="text-muted-foreground text-[10px]">● {order.routeTo}</p>
                </td>
                <td className="py-3 text-xs text-foreground">{order.weight}</td>
                <td className="py-3 text-xs text-muted-foreground">{order.eta}</td>
                <td className="py-3"><StatusBadge status={order.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
