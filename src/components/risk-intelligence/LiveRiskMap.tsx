import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import type { RiskRouteMapData } from "@/components/risk-intelligence/types";

type MapClientProps = {
  routes: RiskRouteMapData[];
};

type MapClientComponent = ComponentType<MapClientProps>;

export function LiveRiskMap({ routes }: MapClientProps) {
  const [ClientMap, setClientMap] = useState<MapClientComponent | null>(null);

  useEffect(() => {
    let mounted = true;

    import("@/components/risk-intelligence/LiveRiskMapClient").then((module) => {
      if (mounted) {
        setClientMap(() => module.LiveRiskMapClient);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-lg border border-border bg-background">
      {ClientMap ? (
        <ClientMap routes={routes} />
      ) : (
        <div className="flex h-full items-center justify-center bg-card text-sm text-muted-foreground">
          Loading live risk map...
        </div>
      )}

      <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-border/80 bg-card/95 px-3 py-2 backdrop-blur">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Risk Legend</p>
        <div className="space-y-1.5 text-[11px]">
          <div className="flex items-center gap-2 text-foreground">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span>High Risk ({'>'}70%)</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span>Medium Risk (40-70%)</span>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span>Low Risk ({'<'}40%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
