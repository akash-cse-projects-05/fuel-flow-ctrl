import { Search, Bell, ShieldAlert } from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";

const navItems = [
  { label: "Overview", to: "/overview" },
  { label: "Orders", to: "/orders" },
  { label: "Drivers", to: "/drivers" },
  { label: "Documents", to: "/documents" },
  { label: "Finance", to: "/finance" },
  { label: "Analytics", to: "/analytics" },
  { label: "Risk Intelligence", to: "/", icon: ShieldAlert },
] as const;

export function TopNav() {
  const location = useLocation();

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-card">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">F</span>
          </div>
          <span className="text-foreground font-semibold text-lg tracking-tight">FuelOptiChain</span>
          <span className="text-primary font-medium text-xs ml-0.5">AI</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`nav-link ${isActive(item.to) ? "nav-link-active" : ""}`}
            >
              <span className="inline-flex items-center gap-1.5">
                {item.icon ? <item.icon className="h-3.5 w-3.5" /> : null}
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg hover:bg-accent transition-colors">
          <Search className="w-4 h-4 text-muted-foreground" />
        </button>
        <button className="p-2 rounded-lg hover:bg-accent transition-colors relative">
          <Bell className="w-4 h-4 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <div className="flex items-center gap-2 ml-2">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-foreground text-xs font-semibold">EC</div>
          <div className="hidden lg:block">
            <p className="text-xs font-medium text-foreground leading-tight">Ethan Cole</p>
            <p className="text-[10px] text-muted-foreground leading-tight">Dispatch Ops</p>
          </div>
        </div>
      </div>
    </header>
  );
}
