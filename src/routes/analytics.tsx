import { createFileRoute } from "@tanstack/react-router";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import { PageHero, Panel, StatCard } from "@/components/ui-bits";
import { simulate } from "@/lib/simulation";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
  head: () => ({ meta: [{ title: "Analytics — BioPatch AI" }, { name: "description", content: "Comparative analytics across polymer blends and patient cohorts." }] }),
});

function Analytics() {
  const polymers = ["Chitosan", "Alginate", "PLGA", "PLA", "Gelatin", "Cellulose"];
  const colors = ["oklch(0.78 0.16 195)","oklch(0.7 0.18 160)","oklch(0.72 0.2 285)","oklch(0.78 0.18 70)","oklch(0.7 0.22 25)","oklch(0.65 0.12 220)"];

  const series = polymers.map(p => ({
    name: p,
    data: simulate({ drug: "Insulin", polymer: p, polymerConcentration: 35, thickness: 1.2, temperature: 32, pH: 7.4, humidity: 55, age: 42, weight: 70, metabolism: "normal", duration: 24 }).curve,
  }));

  const cohort = Array.from({ length: 60 }, (_, i) => {
    const w = 40 + Math.random() * 70;
    const a = 18 + Math.random() * 70;
    const r = simulate({ drug: "Ibuprofen", polymer: "PLGA", polymerConcentration: 35, thickness: 1.2, temperature: 32, pH: 7.4, humidity: 55, age: a, weight: w, metabolism: "normal", duration: 24 }).cumulative;
    return { weight: +w.toFixed(1), age: +a.toFixed(0), release: +r.toFixed(1) };
  });

  return (
    <>
      <PageHero eyebrow="Analytics" title={<>Compare polymers, cohorts & <span className="text-gradient-bio">outcomes</span></>} subtitle="Side-by-side kinetics across blends and patient cohort distributions." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Datasets" value="142" hint="biomedical samples" />
          <StatCard label="Mean R²" value="0.91" accent="accent" />
          <StatCard label="Trained models" value="6" accent="bio" />
          <StatCard label="Cohort size" value="60" hint="synthetic patients" />
        </div>

        <Panel title="Release kinetics across polymers">
          <div className="h-80">
            <ResponsiveContainer>
              <LineChart>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                <XAxis type="number" dataKey="t" stroke="oklch(0.7 0.03 230)" fontSize={11} unit="h" allowDuplicatedCategory={false} />
                <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} unit="%" />
                <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {series.map((s, i) => (
                  <Line key={s.name} data={s.data} dataKey="release" name={s.name} stroke={colors[i]} dot={false} strokeWidth={2} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Cohort scatter — weight vs age vs release">
          <div className="h-80">
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                <XAxis type="number" dataKey="weight" name="Weight" unit="kg" stroke="oklch(0.7 0.03 230)" fontSize={11} />
                <YAxis type="number" dataKey="age" name="Age" unit="y" stroke="oklch(0.7 0.03 230)" fontSize={11} />
                <ZAxis type="number" dataKey="release" range={[40, 400]} />
                <Tooltip contentStyle={{ background: "oklch(0.18 0.03 240)", border: "1px solid oklch(0.32 0.03 240)", borderRadius: 12 }} />
                <Scatter data={cohort} fill="oklch(0.78 0.16 195)" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </section>
    </>
  );
}
