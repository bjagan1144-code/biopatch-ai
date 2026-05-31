import { Link, useRouterState } from "@tanstack/react-router";
import { Activity, LogOut, Menu, Shield, User as UserIcon, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { InstallButton } from "@/components/install-button";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/simulator", label: "Simulator" },
  { to: "/dashboard", label: "AI Dashboard" },
  { to: "/analytics", label: "Analytics" },
  { to: "/personalized", label: "Personalized" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/reports", label: "Reports" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="glass-strong border-b border-border/50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-lg bg-gradient-bio blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-bio">
                <Activity className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight">BioPatch <span className="text-gradient-bio">AI</span></span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Bio · Predict · Deliver</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => {
              const active = path === n.to;
              return (
                <Link key={n.to} to={n.to} className={cn(
                  "relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}>
                  {active && <span className="absolute inset-0 rounded-md bg-primary/10 ring-1 ring-primary/30" />}
                  <span className="relative">{n.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <InstallButton />
            <UserMenu />
            <button onClick={() => setOpen(o => !o)} className="lg:hidden rounded-md p-2 text-muted-foreground hover:text-foreground" aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-border/50 px-4 py-3 grid grid-cols-2 gap-1">
            {NAV.map(n => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className={cn("rounded-md px-3 py-2 text-sm", path === n.to ? "bg-primary/10 text-foreground" : "text-muted-foreground")}>{n.label}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

function UserMenu() {
  const { user, role, signOut, loading } = useAuth();
  const [open, setOpen] = useState(false);
  if (loading) return null;
  if (!user) {
    return (
      <Link to="/" className="inline-flex h-9 items-center rounded-md bg-gradient-bio px-4 text-sm font-medium text-primary-foreground ring-glow hover:opacity-95">
        Sign in
      </Link>
    );
  }
  const initial = (user.email ?? "?")[0].toUpperCase();
  return (
    <div className="relative">
      <button onClick={() => setOpen(o => !o)} className="flex h-9 items-center gap-2 rounded-md glass px-2.5 pr-3 text-sm">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-bio text-[11px] font-bold text-primary-foreground">{initial}</span>
        <span className="hidden sm:inline text-xs uppercase tracking-wider text-muted-foreground">{role ?? "viewer"}</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl glass-strong border border-border/60 p-2 text-sm shadow-xl">
          <div className="px-3 py-2 border-b border-border/50">
            <div className="truncate font-medium">{user.email}</div>
            <div className="text-[11px] uppercase tracking-wider text-primary mt-0.5 inline-flex items-center gap-1"><Shield className="h-3 w-3" />{role}</div>
          </div>
          <Link to="/profile" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-primary/10"><UserIcon className="h-4 w-4" /> Profile</Link>
          {role === "admin" && (
            <Link to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-primary/10"><Shield className="h-4 w-4" /> Admin Panel</Link>
          )}
          <button onClick={() => { setOpen(false); signOut(); }} className="w-full flex items-center gap-2 rounded-md px-3 py-2 hover:bg-destructive/10 text-destructive"><LogOut className="h-4 w-4" /> Sign out</button>
        </div>
      )}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <div className="font-display text-lg font-bold">BioPatch <span className="text-gradient-bio">AI</span></div>
          <p className="mt-2 text-muted-foreground">Intelligent biopolymer drug-delivery patches with real-time release modeling.</p>
        </div>
        <div>
          <div className="font-medium mb-2">Platform</div>
          <ul className="space-y-1 text-muted-foreground">
            <li><Link to="/simulator">Simulator</Link></li>
            <li><Link to="/dashboard">AI Dashboard</Link></li>
            <li><Link to="/analytics">Analytics</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Research</div>
          <ul className="space-y-1 text-muted-foreground">
            <li><Link to="/personalized">Personalized Medicine</Link></li>
            <li><Link to="/sustainability">Sustainability</Link></li>
            <li><Link to="/reports">Research Reports</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Project</div>
          <ul className="space-y-1 text-muted-foreground">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/admin">Admin Panel</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50 py-4 text-center text-xs text-muted-foreground">
        © 2026 BioPatch AI · Research demonstration platform
      </div>
    </footer>
  );
}
