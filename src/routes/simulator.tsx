import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { simulate, SimInputs } from "@/lib/simulation";
import { PageHero, Panel, StatCard } from "@/components/ui-bits";
import { Play, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/simulator")({
  component: Simulator,
  head: () => ({ meta: [
    { title: "Simulator — BioPatch AI" },
    { name: "description", content: "Interactive simulator for biopolymer patch drug release kinetics." },
  ]}),
});

const DRUGS = ["Insulin", "Ibuprofen", "Lidocaine", "Nicotine", "Diclofenac", "Caffeine"];
const POLYMERS = ["Chitosan", "Alginate", "PLGA", "PLA", "Gelatin", "Cellulose"];

function Simulator() {
  const initial: SimInputs = {
    drug: "Insulin", polymer: "Chitosan", polymerConcentration: 35,
    thickness: 1.2, temperature: 32, pH: 7.4, humidity: 55,
    age: 42, weight: 70, metabolism: "normal", duration: 24,
  };
  const [inp, setInp] = useState<SimInputs>(initial);
  const [result, setResult] = useState(() => simulate(initial));
  const [dirty, setDirty] = useState(false);
  const [running, setRunning] = useState(false);
  const set = <K extends keyof SimInputs>(k: K, v: SimInputs[K]) => { setInp(p => ({ ...p, [k]: v })); setDirty(true); };
  const runPrediction = () => {
    setRunning(true);
    // Run synchronously on next frame so the button shows feedback, then update results instantly.
    requestAnimationFrame(() => {
      const r = simulate(inp);
      setResult(r);
      setDirty(false);
      setRunning(false);
    });
  };

  const riskColor = result.overdoseRisk === "high" ? "destructive" : result.overdoseRisk === "moderate" ? "accent" : "primary";

  return (
    <>
      <PageHero eyebrow="Simulator" title={<>Drug release <span className="text-gradient-bio">simulator</span></>} subtitle="Tune patch parameters and patient profile, then click Run Prediction to update the kinetic model and recompute peak rate, half-release and risk." />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid gap-6 lg:grid-cols-[380px_1fr]">
        <Panel title="Parameters" action={<button onClick={() => { setInp(initial); setResult(simulate(initial)); setDirty(false); }} className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"><RotateCcw className="h-3 w-3" />Reset</button>}>
          <div className="space-y-4 text-sm">
            <Field label="Drug">
              <select value={inp.drug} onChange={e => set("drug", e.target.value)} className="select">
                {DRUGS.map(d => <option key={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Polymer">
              <select value={inp.polymer} onChange={e => set("polymer", e.target.value)} className="select">
                {POLYMERS.map(d => <option key={d}>{d}</option>)}
              </select>
            </Field>
            <Slider label="Polymer concentration" unit="%" min={5} max={80} value={inp.polymerConcentration} onChange={v => set("polymerConcentration", v)} />
            <Slider label="Patch thickness" unit="mm" min={0.2} max={5} step={0.1} value={inp.thickness} onChange={v => set("thickness", v)} />
            <Slider label="Temperature" unit="°C" min={20} max={42} value={inp.temperature} onChange={v => set("temperature", v)} />
            <Slider label="pH" unit="" min={3} max={9} step={0.1} value={inp.pH} onChange={v => set("pH", v)} />
            <Slider label="Humidity" unit="%" min={10} max={95} value={inp.humidity} onChange={v => set("humidity", v)} />
            <div className="grid grid-cols-2 gap-3">
              <Slider label="Age" unit="y" min={1} max={95} value={inp.age} onChange={v => set("age", v)} />
              <Slider label="Weight" unit="kg" min={3} max={150} value={inp.weight} onChange={v => set("weight", v)} />
            </div>
            <Field label="Metabolism">
              <div className="flex gap-1">
                {(["low","normal","high"] as const).map(m => (
                  <button key={m} onClick={() => set("metabolism", m)} className={`flex-1 rounded-md px-2 py-1.5 text-xs capitalize ${inp.metabolism === m ? "bg-gradient-bio text-primary-foreground" : "glass"}`}>{m}</button>
                ))}
              </div>
            </Field>
            <Slider label="Duration" unit="h" min={1} max={120} value={inp.duration} onChange={v => set("duration", v)} />
            <button onClick={runPrediction} disabled={running} className={`mt-2 w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 font-medium text-primary-foreground bg-gradient-bio ring-glow disabled:opacity-70`}><Play className="h-4 w-4" /> {running ? "Running…" : dirty ? "Run Prediction (changes pending)" : "Run Prediction"}</button>
          </div>
        </Panel>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-4">
            <StatCard label="Cumulative release" value={`${result.cumulative.toFixed(1)}%`} hint={`@${inp.duration}h`} />
            <StatCard label="Peak rate" value={`${result.peakRate.toFixed(2)} %/h`} accent="accent" />
            <StatCard label="Half-release" value={`${result.halfLife} h`} accent="bio" />
            <StatCard label="Overdose risk" value={<span className="capitalize">{result.overdoseRisk}</span>} accent={riskColor as never} hint={`AI confidence ${(result.confidence*100).toFixed(0)}%`} />
          </div>

          <Panel title="Cumulative drug release vs. time">
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={result.curve}>
                  <defs>
                    <linearGradient id="rel" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0.7} />
                      <stop offset="100%" stopColor="oklch(0.78 0.16 195)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                  <XAxis dataKey="t" stroke="oklch(0.7 0.03 230)" fontSize={11} unit="h" />
                  <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} unit="%" />
                  <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                  <Area type="monotone" dataKey="release" stroke="oklch(0.78 0.16 195)" fill="url(#rel)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <div className="grid gap-6 md:grid-cols-2">
            <Panel title="Polymer degradation">
              <div className="h-56">
                <ResponsiveContainer>
                  <LineChart data={result.curve}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                    <XAxis dataKey="t" stroke="oklch(0.7 0.03 230)" fontSize={11} />
                    <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} />
                    <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                    <Line type="monotone" dataKey="degradation" stroke="oklch(0.7 0.18 160)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Panel>
            <Panel title="Diffusion coefficient (norm.)">
              <div className="h-56">
                <ResponsiveContainer>
                  <LineChart data={result.curve}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                    <XAxis dataKey="t" stroke="oklch(0.7 0.03 230)" fontSize={11} />
                    <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} />
                    <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                    <Line type="monotone" dataKey="diffusion" stroke="oklch(0.72 0.2 285)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl glass-strong p-6 ring-1 ring-primary/30">
            <div className="text-xs uppercase tracking-wider text-primary mb-1">AI Recommendation</div>
            <p className="text-sm leading-relaxed">{result.recommendation}</p>
          </motion.div>
        </div>
      </section>

      <style>{`
        .select { width: 100%; background: oklch(0.24 0.03 240 / 0.6); border: 1px solid oklch(0.32 0.03 240 / 0.5); color: var(--foreground); border-radius: 8px; padding: 8px 10px; font-size: 13px; }
        .select option { background: oklch(0.18 0.03 240); }
      `}</style>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</div>
      {children}
    </label>
  );
}

function Slider({ label, unit, min, max, value, onChange, step = 1 }: { label: string; unit: string; min: number; max: number; value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="font-mono text-primary">{value}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} className="w-full accent-[oklch(0.78_0.16_195)]" />
    </div>
  );
}
