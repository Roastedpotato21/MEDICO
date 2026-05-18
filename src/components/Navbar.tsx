import { Link, useLocation } from "react-router-dom";
import { Activity, Building2, Heart, LayoutDashboard, MapPin, Truck, Users } from "lucide-react";

import BackendModeBadge from "@/components/BackendModeBadge";

const navItems = [
  { to: "/", label: "Home", icon: Activity },
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tracking", label: "Tracking", icon: MapPin },
  { to: "/first-aid", label: "First Aid", icon: Heart },
  { to: "/hospitals", label: "Hospitals", icon: Building2 },
  { to: "/driver", label: "Driver", icon: Truck },
  { to: "/volunteers", label: "Volunteers", icon: Users },
];

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">MediAlert</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === to ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <BackendModeBadge />
          <div className="flex md:hidden overflow-x-auto gap-1">
            {navItems.slice(0, 4).map(({ to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center justify-center rounded-lg p-2 ${
                  pathname === to ? "bg-primary/10 text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
