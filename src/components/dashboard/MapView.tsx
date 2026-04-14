import { Search, MapPin, ChevronDown } from "lucide-react";

const vehicles = [
  { id: 1, x: 30, y: 25, label: "#AB045861", type: "Electronics 25kg" },
  { id: 2, x: 55, y: 40 },
  { id: 3, x: 20, y: 55 },
  { id: 4, x: 70, y: 30 },
  { id: 5, x: 45, y: 65 },
  { id: 6, x: 80, y: 50 },
  { id: 7, x: 15, y: 35 },
  { id: 8, x: 60, y: 70 },
  { id: 9, x: 85, y: 20 },
  { id: 10, x: 35, y: 80 },
  { id: 11, x: 90, y: 60 },
];

export function MapView() {
  return (
    <div className="map-container h-full min-h-[400px] relative">
      {/* Map grid background */}
      <div className="absolute inset-0" style={{
        background: `
          linear-gradient(135deg, oklch(0.82 0.03 90) 0%, oklch(0.88 0.02 85) 50%, oklch(0.84 0.03 95) 100%)
        `,
      }}>
        {/* Road grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {/* Horizontal roads */}
          {[20, 35, 50, 65, 80].map(y => (
            <line key={`h${y}`} x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`} stroke="oklch(0.5 0.02 80)" strokeWidth="1" />
          ))}
          {/* Vertical roads */}
          {[15, 30, 45, 60, 75, 90].map(x => (
            <line key={`v${x}`} x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%" stroke="oklch(0.5 0.02 80)" strokeWidth="1" />
          ))}
          {/* Diagonal avenue */}
          <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="oklch(0.5 0.02 80)" strokeWidth="2" />
          <line x1="20%" y1="10%" x2="95%" y2="70%" stroke="oklch(0.5 0.02 80)" strokeWidth="1.5" />
        </svg>

        {/* Area labels */}
        <span className="absolute text-[10px] font-medium uppercase tracking-widest" style={{ top: "12%", left: "8%", color: "oklch(0.5 0.02 80)" }}>Harlem</span>
        <span className="absolute text-[10px] font-medium uppercase tracking-widest" style={{ top: "30%", left: "25%", color: "oklch(0.5 0.02 80)" }}>East Harlem</span>
        <span className="absolute text-[10px] font-medium uppercase tracking-widest" style={{ top: "55%", left: "15%", color: "oklch(0.5 0.02 80)" }}>Midtown</span>
        <span className="absolute text-[10px] font-medium uppercase tracking-widest" style={{ top: "75%", left: "60%", color: "oklch(0.5 0.02 80)" }}>Lower East</span>
        <span className="absolute text-[10px] font-medium uppercase tracking-widest" style={{ top: "18%", right: "8%", color: "oklch(0.5 0.02 80)" }}>Mott Haven</span>

        {/* Water area */}
        <div className="absolute right-0 top-0 w-[15%] h-full" style={{ background: "oklch(0.80 0.04 230 / 0.3)" }} />
      </div>

      {/* Vehicle markers */}
      {vehicles.map((v) => (
        <div
          key={v.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
          style={{ left: `${v.x}%`, top: `${v.y}%` }}
        >
          <div className="w-7 h-7 rounded-full bg-card border-2 border-border flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
            <MapPin className="w-3.5 h-3.5 text-foreground" />
          </div>
          {v.label && (
            <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg px-3 py-1.5 shadow-xl whitespace-nowrap">
              <p className="text-xs font-mono font-semibold text-foreground">{v.label}</p>
              <p className="text-[10px] text-muted-foreground">{v.type}</p>
            </div>
          )}
        </div>
      ))}

      {/* Search bar overlay */}
      <div className="absolute top-4 left-4 right-4 flex items-center gap-3">
        <div className="flex items-center gap-2 bg-card/95 backdrop-blur border border-border rounded-lg px-3 py-2 flex-1 max-w-xs shadow-lg">
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">South Bronx, New York</span>
        </div>
        <div className="flex items-center gap-2 bg-card/95 backdrop-blur border border-border rounded-lg px-3 py-2 shadow-lg">
          <span className="text-xs text-muted-foreground">Sort by</span>
          <span className="text-xs font-semibold text-foreground">In Transit</span>
          <ChevronDown className="w-3 h-3 text-muted-foreground" />
        </div>
      </div>

      {/* Route polyline */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-5">
        <polyline
          points="120,100 200,160 280,130 360,200 440,180"
          fill="none"
          stroke="oklch(0.78 0.12 85)"
          strokeWidth="2.5"
          strokeDasharray="8,4"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
