import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { DeliveryProgress } from "@/components/dashboard/DeliveryProgress";
import { FleetDistribution } from "@/components/dashboard/FleetDistribution";
import { FuelUsage } from "@/components/dashboard/FuelUsage";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { MapView } from "@/components/dashboard/MapView";

export const Route = createFileRoute("/overview")({
  component: OverviewPage,
  head: () => ({
    meta: [
      { title: "Overview - FuelOptiChain AI" },
      { name: "description", content: "AI-powered fleet management, route optimization, and fuel cost analytics dashboard" },
    ],
  }),
});

function OverviewPage() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
          <DeliveryProgress />
          <FleetDistribution />
          <FuelUsage />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-8 lg:gap-5">
          <MapView />
          <OrdersTable />
        </div>
      </div>
    </DashboardLayout>
  );
}
