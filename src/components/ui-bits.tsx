import { ReactNode } from "react";
import { motion } from "framer-motion";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow: string; title: ReactNode; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="relative border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-16">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold">{title}</h1>
          {subtitle && <p className="mt-3 max-w-2xl text-muted-foreground">{subtitle}</p>}
          {children && <div className="mt-6">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

export function StatCard({ label, value, hint, accent }: { label: string; value: ReactNode; hint?: string; accent?: "primary" | "accent" | "bio" | "destructive" }) {
  const ring = accent === "destructive" ? "ring-destructive/40" : accent === "accent" ? "ring-accent/40" : accent === "bio" ? "ring-bio/40" : "ring-primary/30";
  return (
    <div className={`rounded-xl glass p-5 ring-1 ${ring}`}>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-2xl font-bold">{value}</div>
      {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
    </div>
  );
}

export function Panel({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-2xl glass p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}
