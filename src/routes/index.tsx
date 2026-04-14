import { createFileRoute } from "@tanstack/react-router";
import { TopNav } from "@/components/dashboard/TopNav";
import { DeliveryProgress } from "@/components/dashboard/DeliveryProgress";
import { FleetDistribution } from "@/components/dashboard/FleetDistribution";
import { FuelUsage } from "@/components/dashboard/FuelUsage";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { MapView } from "@/components/dashboard/MapView";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "FuelOptiChain AI - Smart Fleet Management Dashboard" },
      { name: "description", content: "AI-powered fleet management, route optimization, and fuel cost analytics dashboard" },
    ],
  }),
});

function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Left column - Analytics panels */}
          <div className="lg:col-span-4 flex flex-col gap-4 lg:gap-5">
            <DeliveryProgress />
            <FleetDistribution />
            <FuelUsage />
          </div>

          {/* Right column - Map + Orders */}
          <div className="lg:col-span-8 flex flex-col gap-4 lg:gap-5">
            <MapView />
            <OrdersTable />
          </div>
        </div>
      </main>
    </div>
  );
}
