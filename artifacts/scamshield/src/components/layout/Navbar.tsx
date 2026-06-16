import { Link, useLocation } from "wouter";
import { Shield, ShieldAlert, LayoutDashboard, Map, Newspaper, CreditCard, Info, Mail, LogIn, LogOut, Menu, X, User, History, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@workspace/replit-auth-web";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const mainLinks = [
    { href: "/scanner", label: "Scanner", icon: ShieldAlert },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/threats", label: "Threat Map", icon: Map },
    { href: "/digest", label: "Weekly Digest", icon: Newspaper },
    { href: "/pricing", label: "Pricing", icon: CreditCard },
  ];

  const secondaryLinks = [
    { href: "/about", label: "About", icon: Info },
    { href: "/contact", label: "Contact", icon: Mail },
  ];

  const userLinks = isAuthenticated ? [
    { href: "/history", label: "My History", icon: History },
    { href: "/admin", label: "Admin Portal", icon: Settings },
  ] : [];

  const allLinks = [...mainLinks, ...secondaryLinks, ...userLinks];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight transition-colors hover:text-primary/80 shrink-0">
          <Shield className="h-6 w-6" />
          <span>ScamShield</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5">
          {mainLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href || (link.href === "/scanner" && location === "/scan");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}

          <span className="w-px h-5 bg-border" />

          {secondaryLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}

          <span className="w-px h-5 bg-border" />

          {!isLoading && (
            isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/history"
                  className={cn(
                    "flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary",
                    location === "/history" ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <History className="h-4 w-4" />
                  History
                </Link>
                <Link
                  href="/admin"
                  className={cn(
                    "flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary",
                    location === "/admin" ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <Settings className="h-4 w-4" />
                  Admin
                </Link>
                <span className="w-px h-5 bg-border" />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                    {user?.profileImageUrl ? (
                      <img src={user.profileImageUrl} alt="" className="w-7 h-7 rounded-full object-cover" />
                    ) : (
                      <User className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <span className="font-medium text-foreground">{user?.firstName || "User"}</span>
                </div>
                <Button variant="outline" size="sm" onClick={logout} className="gap-1.5 h-8">
                  <LogOut className="h-3.5 w-3.5" />
                  Log out
                </Button>
              </div>
            ) : (
              <Button size="sm" onClick={login} className="gap-1.5 h-8">
                <LogIn className="h-3.5 w-3.5" />
                Log in
              </Button>
            )
          )}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t bg-background/98 backdrop-blur">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {allLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-muted hover:text-foreground",
                    isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t">
              {!isLoading && (
                isAuthenticated ? (
                  <div className="flex items-center justify-between px-3">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                        {user?.profileImageUrl ? (
                          <img src={user.profileImageUrl} alt="" className="w-7 h-7 rounded-full object-cover" />
                        ) : (
                          <User className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <span className="font-medium">{user?.firstName || "User"}</span>
                    </div>
                    <Button variant="outline" size="sm" onClick={logout} className="gap-1.5 h-8">
                      <LogOut className="h-3.5 w-3.5" />
                      Log out
                    </Button>
                  </div>
                ) : (
                  <Button className="w-full gap-2" onClick={login}>
                    <LogIn className="h-4 w-4" />
                    Log in
                  </Button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
