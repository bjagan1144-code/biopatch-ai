import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHero, Panel, StatCard } from "@/components/ui-bits";
import { Leaf, Recycle, Sprout } from "lucide-react";

export const Route = createFileRoute("/sustainability")({
  component: Sustainability,
  head: () => ({ meta: [{ title: "Sustainability — BioPatch AI" }] }),
});

const POLYMERS = [
  { name: "Chitosan",  eco: 92, days: 60, co2: 0.4 },
  { name: "Alginate",  eco: 95, days: 45, co2: 0.3 },
  { name: "PLGA",      eco: 70, days: 180, co2: 1.2 },
  { name: "PLA",       eco: 75, days: 150, co2: 1.1 },
  { name: "Gelatin",   eco: 90, days: 50, co2: 0.5 },
  { name: "Cellulose", eco: 96, days: 70, co2: 0.35 },
];
const COLORS = ["oklch(0.78 0.16 195)","oklch(0.7 0.18 160)","oklch(0.72 0.2 285)","oklch(0.78 0.18 70)","oklch(0.7 0.22 25)","oklch(0.65 0.12 220)"];

function Sustainability() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title={<>Biodegradability & <span className="text-gradient-bio">eco impact</span></>} subtitle="Measure the environmental footprint of every polymer blend in your formulation." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Avg. eco score" value="86 / 100" accent="accent" />
          <StatCard label="Avg. biodegrade" value="92 days" accent="primary" />
          <StatCard label="CO₂ saved vs. plastic" value="68%" accent="bio" />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Panel title="Eco-score by polymer">
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={POLYMERS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                  <XAxis dataKey="name" stroke="oklch(0.7 0.03 230)" fontSize={11} />
                  <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} />
                  <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                  <Bar dataKey="eco" radius={[6, 6, 0, 0]}>
                    {POLYMERS.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
          <Panel title="Biodegradation timeline (days)">
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={POLYMERS} dataKey="days" nameKey="name" outerRadius={110} label>
                    {POLYMERS.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { i: Leaf, t: "100% biodegradable", d: "All catalogued polymers fully decompose under physiological/composting conditions." },
            { i: Recycle, t: "Circular sourcing", d: "Algae, crustacean shells, and plant cellulose feedstocks reduce upstream impact." },
            { i: Sprout, t: "Lower CO₂ footprint", d: "Bio-derived blends emit on average 68% less CO₂ than equivalent synthetic patches." },
          ].map(({ i: I, t, d }) => (
            <div key={t} className="rounded-2xl glass p-5">
              <I className="h-5 w-5 text-accent" />
              <div className="mt-3 font-display text-lg font-semibold">{t}</div>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
