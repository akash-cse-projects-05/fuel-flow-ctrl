import { FormEvent, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bot,
  ChevronDown,
  CheckCircle2,
  CloudRain,
  Newspaper,
  Radio,
  Search,
  ShieldAlert,
  Ship,
  Sparkles,
  Timer,
  TrafficCone,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { LiveRiskMap } from "@/components/risk-intelligence/LiveRiskMap";
import type { RiskRouteMapData } from "@/components/risk-intelligence/types";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

type ThreatSource = "Weather" | "Port" | "Traffic" | "News" | "Low";

interface RoutePrediction extends RiskRouteMapData {
  primaryThreat: string;
  threatSource: ThreatSource;
  hoursUntilDisruption: number;
}

interface RouteOption {
  label: string;
  corridor: string;
  eta: string;
  cost: string;
  risk: number;
  recommended?: boolean;
  savings?: string;
}

interface IntelligenceFeed {
  id: string;
  title: string;
  source: string;
  updated: string;
  borderClass: string;
  sourceTone: string;
  Icon: ComponentType<{ className?: string }>;
}

const routePredictions: RoutePrediction[] = [
  {
    id: "RT-IND-001",
    name: "Mumbai -> Delhi",
    cargoType: "Pharma Containers",
    eta: "22 hrs",
    risk: 75,
    primaryThreat: "Cyclone Warning",
    threatSource: "Weather",
    hoursUntilDisruption: 18,
    path: [
      [19.076, 72.8777],
      [21.1702, 72.8311],
      [23.2599, 77.4126],
      [28.6139, 77.209],
    ],
    marker: [23.2599, 77.4126],
  },
  {
    id: "RT-USA-014",
    name: "Brooklyn -> South Bronx",
    cargoType: "Retail Parcels",
    eta: "1h 45m",
    risk: 32,
    primaryThreat: "Traffic Congestion",
    threatSource: "Traffic",
    hoursUntilDisruption: 54,
    path: [
      [40.6782, -73.9442],
      [40.7465, -73.9884],
      [40.8028, -73.9498],
      [40.8337, -73.9113],
    ],
    marker: [40.8028, -73.9498],
  },
  {
    id: "RT-DE-221",
    name: "Berlin Mitte -> Kreuzberg",
    cargoType: "Documents",
    eta: "32 mins",
    risk: 15,
    primaryThreat: "Low",
    threatSource: "Low",
    hoursUntilDisruption: 72,
    path: [
      [52.52, 13.405],
      [52.5147, 13.4015],
      [52.5072, 13.4084],
      [52.4986, 13.4033],
    ],
    marker: [52.5072, 13.4084],
  },
  {
    id: "RT-USA-099",
    name: "LA Beverly Hills -> Santa Monica",
    cargoType: "Cold Chain Food",
    eta: "2h 50m",
    risk: 61,
    primaryThreat: "Port Congestion",
    threatSource: "Port",
    hoursUntilDisruption: 30,
    path: [
      [34.0736, -118.4004],
      [34.0475, -118.4027],
      [34.0354, -118.4695],
      [34.0195, -118.4912],
    ],
    marker: [34.0354, -118.4695],
  },
];

const routeAlternatives: Record<string, RouteOption[]> = {
  "RT-IND-001": [
    {
      label: "Route A (Original)",
      corridor: "NH48",
      eta: "22 hrs",
      cost: "$12,400",
      risk: 75,
    },
    {
      label: "Route B (Recommended ✓)",
      corridor: "Via Jaipur",
      eta: "18 hrs",
      cost: "$4,400",
      risk: 12,
      recommended: true,
      savings: "Saves $8K, 4hrs faster",
    },
    {
      label: "Route C (Alternate)",
      corridor: "Via Nagpur",
      eta: "26 hrs",
      cost: "$10,200",
      risk: 45,
    },
  ],
  "RT-USA-099": [
    {
      label: "Route A (Original)",
      corridor: "I-10 Corridor",
      eta: "2h 50m",
      cost: "$2,100",
      risk: 61,
    },
    {
      label: "Route B (Recommended ✓)",
      corridor: "Via CA-1",
      eta: "2h 20m",
      cost: "$1,650",
      risk: 28,
      recommended: true,
      savings: "Saves $450, 30min faster",
    },
    {
      label: "Route C (Alternate)",
      corridor: "Via Century Blvd",
      eta: "3h 05m",
      cost: "$1,880",
      risk: 42,
    },
  ],
};

const intelligenceFeeds: IntelligenceFeed[] = [
  {
    id: "weather",
    title: "Cyclone warning: Gujarat coast - Severity HIGH",
    source: "Weather",
    updated: "Updated 4min ago",
    borderClass: "border-red-500",
    sourceTone: "text-red-400",
    Icon: CloudRain,
  },
  {
    id: "port",
    title: "JNPT Mumbai - Congestion 340% above normal",
    source: "Port Status",
    updated: "Updated 11min ago",
    borderClass: "border-orange-400",
    sourceTone: "text-orange-300",
    Icon: Ship,
  },
  {
    id: "traffic",
    title: "NH48 Delhi-Mumbai - Heavy congestion km 234-267",
    source: "Traffic",
    updated: "Updated 2min ago",
    borderClass: "border-yellow-400",
    sourceTone: "text-yellow-300",
    Icon: TrafficCone,
  },
  {
    id: "news",
    title: "Labor strike at Chennai port enters day 3 - Gemini Web Grounding",
    source: "News",
    updated: "Updated 28min ago",
    borderClass: "border-blue-400",
    sourceTone: "text-blue-300",
    Icon: Newspaper,
  },
];

const QUERY_DEFAULT = "📊 Analyzing live feeds across weather, port, traffic and news sources... 2 routes currently above risk threshold. Recommend reviewing Mumbai-Delhi and LA routes immediately.";
const QUERY_MUMBAI = "⚠ Cyclone Biparjoy is forming 200km off Gujarat coast. Mumbai port showing 340% congestion. Recommend diverting via Jaipur - saves $8,200 and avoids 18-hour delay.";
const QUERY_BROOKLYN = "🟡 Moderate traffic risk on I-278 corridor. No major disruptions predicted in next 72 hours. Current ETA on track.";

function resolveQuery(query: string) {
  const normalized = query.toLowerCase().trim();

  if (normalized.includes("mumbai") && normalized.includes("delhi")) {
    return QUERY_MUMBAI;
  }

  if (normalized.includes("brooklyn")) {
    return QUERY_BROOKLYN;
  }

  return QUERY_DEFAULT;
}

function getRiskTextColor(risk: number) {
  if (risk > 70) return "text-red-300";
  if (risk >= 40) return "text-yellow-300";
  return "text-emerald-300";
}

function getRiskRowClass(risk: number) {
  if (risk > 70) return "border-red-500/30 bg-red-500/10";
  if (risk >= 40) return "border-yellow-500/30 bg-yellow-500/10";
  return "border-emerald-500/30 bg-emerald-500/10";
}

function getRiskBarClass(risk: number) {
  if (risk > 70) return "bg-red-500";
  if (risk >= 40) return "bg-yellow-500";
  return "bg-emerald-500";
}

export const Route = createFileRoute("/")({
  component: RiskIntelligencePage,
  head: () => ({
    meta: [
      { title: "LogiSense - Predictive Disruption Intelligence" },
      {
        name: "description",
        content: "Predict 24-72 hour disruptions and auto-recommend lower-risk routes with ETA and cost comparisons.",
      },
    ],
  }),
});

function RiskIntelligencePage() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<string | null>(QUERY_DEFAULT);
  const [feedOpen, setFeedOpen] = useState(true);
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);

  const selectedRoute = useMemo(
    () => routePredictions.find((route) => route.id === selectedRouteId) ?? null,
    [selectedRouteId],
  );

  const alternatives = useMemo(() => {
    if (!selectedRouteId) return [];
    return routeAlternatives[selectedRouteId] ?? [];
  }, [selectedRouteId]);

  const handleQuerySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResponse(resolveQuery(query));
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-5">
        <motion.section
          className="dashboard-card"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[11px] text-primary">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span className="font-semibold">LogiSense Predictive Disruption Intelligence</span>
              </div>
              <h1 className="text-xl font-semibold text-foreground">What is threatening your corridors this week?</h1>
              <p className="mt-1 text-xs text-muted-foreground">Query weather, ports, traffic, and grounded news updates in one place.</p>
            </div>
          </div>

          <form onSubmit={handleQuerySubmit} className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ask anything - e.g. What's threatening my Mumbai-Delhi corridor this week?"
                className="h-11 border-border bg-surface pl-10 text-sm"
              />
            </div>
            <Button type="submit" className="h-11 gap-1.5">
              <Search className="h-4 w-4" />
              Analyze
            </Button>
          </form>

          {response && (
            <motion.div
              className="mt-4 rounded-xl border border-border bg-surface p-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">AI Route Brief</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">{response}</p>
                </div>
              </div>
            </motion.div>
          )}
        </motion.section>

        <motion.section
          className="dashboard-card p-0"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Live Supply Chain Risk Map</h2>
              <p className="text-xs text-muted-foreground">Animated routes with live disruption risk overlays</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-warning/40 bg-warning/10 px-3 py-1 text-[11px] text-warning">
              <Timer className="h-3.5 w-3.5" />
              <span className="font-semibold">Predictive Window: 24-72h</span>
            </div>
          </div>
          <div className="p-5 pt-4">
            <LiveRiskMap routes={routePredictions} />
          </div>
        </motion.section>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <motion.section
            className="dashboard-card xl:col-span-7"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-foreground">Risk Intelligence</h3>
                <p className="text-xs text-muted-foreground">Per-route disruption probability with threat attribution</p>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                72h Prediction Window
              </div>
            </div>

            <div className="space-y-3">
              {routePredictions.map((route) => (
                <div key={route.id} className={`rounded-lg border p-3 ${getRiskRowClass(route.risk)}`}>
                  <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{route.name}</p>
                      <p className="text-[11px] text-muted-foreground">Primary threat: {route.primaryThreat} ({route.threatSource})</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${getRiskTextColor(route.risk)}`}>{route.risk}% Risk</p>
                      <p className="text-[11px] text-muted-foreground">{route.hoursUntilDisruption} hrs to predicted disruption</p>
                    </div>
                  </div>

                  <div className="mb-2 h-2 overflow-hidden rounded-full bg-muted">
                    <div className={`h-full rounded-full transition-all ${getRiskBarClass(route.risk)}`} style={{ width: `${route.risk}%` }} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Radio className="h-3.5 w-3.5" />
                      <span>{route.id}</span>
                    </div>

                    {route.risk > 50 ? (
                      <Button
                        size="sm"
                        className="h-7 gap-1.5 text-[11px]"
                        onClick={() => setSelectedRouteId(route.id)}
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        View Alternatives
                      </Button>
                    ) : (
                      <span className="text-emerald-300">No intervention required</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            className="dashboard-card xl:col-span-5"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
          >
            <Collapsible open={feedOpen} onOpenChange={setFeedOpen}>
              <CollapsibleTrigger className="mb-4 flex w-full items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 text-left">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Live Intelligence Feeds</h3>
                  <p className="text-[11px] text-muted-foreground">Multi-source telemetry with live status</p>
                </div>
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${feedOpen ? "rotate-180" : ""}`} />
              </CollapsibleTrigger>

              <CollapsibleContent className="space-y-3">
                {intelligenceFeeds.map((feed) => (
                  <div key={feed.id} className={`rounded-lg border border-border bg-surface p-3 pl-4 ${feed.borderClass} border-l-4`}>
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <feed.Icon className={`h-4 w-4 ${feed.sourceTone}`} />
                        <span className="text-xs font-semibold text-foreground">{feed.source}</span>
                        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] text-muted-foreground">Source Feed</span>
                      </div>
                      <span className="flex items-center gap-1 text-[10px] text-emerald-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        Live
                      </span>
                    </div>
                    <p className="text-xs text-foreground">{feed.title}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{feed.updated}</p>
                  </div>
                ))}
              </CollapsibleContent>
            </Collapsible>
          </motion.section>
        </div>
      </div>

      <Sheet open={Boolean(selectedRoute)} onOpenChange={(open) => !open && setSelectedRouteId(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto border-border bg-card sm:max-w-3xl">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-warning" />
              Auto-Route Recommendation
            </SheetTitle>
            <SheetDescription>
              {selectedRoute ? `${selectedRoute.name} exceeds risk threshold. Compare alternates before disruption.` : ""}
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">Route Option</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">ETA</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">Cost</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">Risk</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">Decision</th>
                </tr>
              </thead>
              <tbody>
                {alternatives.map((option) => (
                  <tr key={option.label} className={`border-b border-border/60 ${option.recommended ? "bg-emerald-500/10" : "bg-card"}`}>
                    <td className="px-3 py-3">
                      <div>
                        <p className="text-xs font-semibold text-foreground">{option.label}</p>
                        <p className="text-[11px] text-muted-foreground">{option.corridor}</p>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-xs text-foreground">{option.eta}</td>
                    <td className="px-3 py-3 text-xs text-foreground">{option.cost}</td>
                    <td className={`px-3 py-3 text-xs font-semibold ${getRiskTextColor(option.risk)}`}>{option.risk}%</td>
                    <td className="px-3 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {option.recommended && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Recommended
                          </span>
                        )}
                        <Button size="sm" variant={option.recommended ? "default" : "secondary"} className="h-7 px-2.5 text-[11px]">
                          Select Route
                        </Button>
                      </div>
                      {option.savings && (
                        <p className="mt-1 text-[11px] font-medium text-emerald-300">{option.savings}</p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SheetContent>
      </Sheet>
    </DashboardLayout>
  );
}
