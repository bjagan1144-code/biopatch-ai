import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Panel, StatCard } from "@/components/ui-bits";
import { simulate } from "@/lib/simulation";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/personalized")({
  component: Personalized,
  head: () => ({ meta: [{ title: "Personalized Medicine — BioPatch AI" }] }),
});

function Personalized() {
  const [age, setAge] = useState(42);
  const [weight, setWeight] = useState(70);
  const [meta, setMeta] = useState<"low"|"normal"|"high">("normal");
  const r = simulate({ drug: "Insulin", polymer: "Chitosan", polymerConcentration: 35, thickness: 1.2, temperature: 32, pH: 7.4, humidity: 55, age, weight, metabolism: meta, duration: 24 });
  const recommendedDose = (r.cumulative * weight / 100).toFixed(1);

  return (
    <>
      <PageHero eyebrow="Personalized Medicine" title={<>Patient-aware <span className="text-gradient-bio">controlled release</span></>} subtitle="Tailor patch design to a patient's age, weight and metabolism." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid gap-6 lg:grid-cols-[360px_1fr]">
        <Panel title="Patient profile">
          <div className="space-y-5 text-sm">
            <Range label="Age" v={age} u="y" min={1} max={95} on={setAge} />
            <Range label="Weight" v={weight} u="kg" min={3} max={150} on={setWeight} />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Metabolism</div>
              <div className="flex gap-1">
                {(["low","normal","high"] as const).map(m => (
                  <button key={m} onClick={() => setMeta(m)} className={`flex-1 rounded-md px-2 py-1.5 text-xs capitalize ${meta === m ? "bg-gradient-bio text-primary-foreground" : "glass"}`}>{m}</button>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Recommended dose" value={`${recommendedDose} mg`} accent="primary" />
            <StatCard label="Half-release" value={`${r.halfLife} h`} accent="accent" />
            <StatCard label="Risk" value={<span className="capitalize">{r.overdoseRisk}</span>} accent={r.overdoseRisk === "high" ? "destructive" : "bio"} />
          </div>
          <Panel title="Personalized release profile">
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={r.curve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                  <XAxis dataKey="t" stroke="oklch(0.7 0.03 230)" fontSize={11} unit="h" />
                  <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} unit="%" />
                  <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                  <Line type="monotone" dataKey="release" stroke="oklch(0.78 0.16 195)" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Panel>
          <div className="rounded-2xl glass-strong p-6 ring-1 ring-primary/30">
            <div className="text-xs uppercase tracking-wider text-primary mb-1">Personalized Recommendation</div>
            <p className="text-sm">{r.recommendation}</p>
          </div>
        </div>
      </section>
    </>
  );
}

function Range({ label, v, u, min, max, on }: { label: string; v: number; u: string; min: number; max: number; on: (n: number) => void }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="font-mono text-primary">{v}{u}</span>
      </div>
      <input type="range" min={min} max={max} value={v} onChange={e => on(+e.target.value)} className="w-full accent-[oklch(0.78_0.16_195)]" />
    </div>
  );
}
