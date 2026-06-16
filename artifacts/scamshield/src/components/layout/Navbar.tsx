import { Link, useLocation } from "wouter";
import { Shield, ShieldAlert, ShieldCheck, Activity, BarChart3, LayoutDashboard, Map, Newspaper, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: "/scan", label: "Scanner", icon: ShieldAlert },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/threats", label: "Threat Map", icon: Map },
    { href: "/digest", label: "Weekly Digest", icon: Newspaper },
    { href: "/pricing", label: "Pricing", icon: CreditCard },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight transition-colors hover:text-primary/80">
          <Shield className="h-6 w-6" />
          <span>ScamShield</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
