import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHero, Panel, StatCard } from "@/components/ui-bits";
import { FEATURE_IMPORTANCE, SAMPLE_DATASET, simulate } from "@/lib/simulation";
import { Activity, Cpu, Droplet, Thermometer, Wind } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "AI Dashboard — BioPatch AI" }, { name: "description", content: "Real-time AI dashboard for biopolymer drug release telemetry." }] }),
});

function Dashboard() {
  const [tick, setTick] = useState(0);
  useEffect(() => { const i = setInterval(() => setTick(t => t + 1), 1500); return () => clearInterval(i); }, []);

  const live = simulate({
    drug: "Insulin", polymer: "Chitosan",
    polymerConcentration: 30 + Math.sin(tick / 3) * 8,
    thickness: 1.2, temperature: 32 + Math.sin(tick / 4) * 1.2,
    pH: 7.3 + Math.cos(tick / 5) * 0.2, humidity: 55 + Math.sin(tick / 2) * 6,
    age: 42, weight: 70, metabolism: "normal", duration: 24,
  });

  const env = [
    { i: Thermometer, l: "Skin temp", v: `${(32 + Math.sin(tick / 4) * 1.2).toFixed(1)}°C`, c: "primary" },
    { i: Droplet, l: "Hydration", v: `${(55 + Math.sin(tick / 2) * 6).toFixed(0)}%`, c: "accent" },
    { i: Wind, l: "Airflow", v: `${(0.4 + Math.cos(tick / 3) * 0.2).toFixed(2)} m/s`, c: "bio" },
    { i: Activity, l: "Heart rate", v: `${(72 + Math.round(Math.sin(tick / 2) * 6))} bpm`, c: "primary" },
  ];

  return (
    <>
      <PageHero eyebrow="AI Dashboard" title={<>Real-time release <span className="text-gradient-bio">telemetry</span></>} subtitle="Live simulation feed with environmental conditions, kinetic model output and AI confidence." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          {env.map(({ i: I, l, v }) => (
            <div key={l} className="rounded-xl glass p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-bio flex items-center justify-center"><I className="h-5 w-5 text-primary-foreground" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
                <div className="font-display text-xl font-bold font-mono">{v}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Panel title="Live release & degradation feed">
              <div className="h-80">
                <ResponsiveContainer>
                  <LineChart data={live.curve}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                    <XAxis dataKey="t" stroke="oklch(0.7 0.03 230)" fontSize={11} unit="h" />
                    <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} />
                    <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line isAnimationActive type="monotone" dataKey="release" name="Release %" stroke="oklch(0.78 0.16 195)" strokeWidth={2.5} dot={false} />
                    <Line isAnimationActive type="monotone" dataKey="degradation" name="Degradation %" stroke="oklch(0.7 0.18 160)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          </div>

          <Panel title="AI confidence">
            <div className="h-56">
              <ResponsiveContainer>
                <RadialBarChart innerRadius="60%" outerRadius="100%" data={[{ name: "conf", value: live.confidence * 100, fill: "oklch(0.78 0.16 195)" }]} startAngle={90} endAngle={-270}>
                  <RadialBar background dataKey="value" cornerRadius={20} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="-mt-32 text-center">
              <div className="font-display text-4xl font-bold text-gradient-bio">{(live.confidence * 100).toFixed(0)}%</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">model confidence</div>
            </div>
            <div className="mt-24 text-sm text-muted-foreground"><Cpu className="inline h-4 w-4 mr-1 text-primary" /> Gradient Boosting Regressor · v2.4</div>
          </Panel>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel title="Feature importance">
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={FEATURE_IMPORTANCE} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                  <XAxis type="number" stroke="oklch(0.7 0.03 230)" fontSize={11} />
                  <YAxis dataKey="feature" type="category" stroke="oklch(0.7 0.03 230)" fontSize={11} width={140} />
                  <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                  <Bar dataKey="importance" radius={[0, 6, 6, 0]}>
                    {FEATURE_IMPORTANCE.map((_, i) => <Cell key={i} fill={["oklch(0.78 0.16 195)","oklch(0.7 0.18 160)","oklch(0.72 0.2 285)","oklch(0.78 0.18 70)","oklch(0.7 0.22 25)","oklch(0.78 0.16 195)","oklch(0.7 0.18 160)"][i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
          <Panel title="Model accuracy by drug">
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={SAMPLE_DATASET}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                  <XAxis dataKey="drug" stroke="oklch(0.7 0.03 230)" fontSize={11} />
                  <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} domain={[0.7, 1]} />
                  <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                  <Bar dataKey="accuracy" fill="oklch(0.7 0.18 160)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>
      </section>
    </>
  );
}
