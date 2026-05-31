import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Panel } from "@/components/ui-bits";
import { Download, FileText } from "lucide-react";

export const Route = createFileRoute("/reports")({
  component: Reports,
  head: () => ({ meta: [{ title: "Research Reports — BioPatch AI" }] }),
});

const REPORTS = [
  { id: "BPA-001", title: "Insulin / Chitosan transdermal patch — kinetic profile", date: "2026-04-12", author: "Dr. R. Mehta" },
  { id: "BPA-002", title: "PLGA sustained release for chronic pain management", date: "2026-04-04", author: "Lab Cohort 7" },
  { id: "BPA-003", title: "Alginate biodegradation under varied humidity", date: "2026-03-28", author: "S. Nair" },
  { id: "BPA-004", title: "Personalized dosing for pediatric oral patches", date: "2026-03-19", author: "Pediatrics WG" },
];

function Reports() {
  return (
    <>
      <PageHero eyebrow="Research Reports" title={<>Generated <span className="text-gradient-bio">research reports</span></>} subtitle="Auto-generated, exportable summaries from every simulation run." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <Panel title="Recent reports">
          <ul className="divide-y divide-border/50">
            {REPORTS.map(r => (
              <li key={r.id} className="flex items-center justify-between py-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-gradient-bio flex items-center justify-center"><FileText className="h-5 w-5 text-primary-foreground" /></div>
                  <div>
                    <div className="font-medium">{r.title}</div>
                    <div className="text-xs text-muted-foreground font-mono">{r.id} · {r.date} · {r.author}</div>
                  </div>
                </div>
                <button className="inline-flex items-center gap-1.5 text-sm rounded-md glass px-3 py-1.5 hover:bg-white/5"><Download className="h-4 w-4" /> PDF</button>
              </li>
            ))}
          </ul>
        </Panel>
      </section>
    </>
  );
}
