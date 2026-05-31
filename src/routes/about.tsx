import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/ui-bits";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({ meta: [{ title: "About — BioPatch AI" }, { name: "description", content: "About the BioPatch AI research platform." }] }),
});

function About() {
  return (
    <>
      <PageHero eyebrow="About" title={<>The BioPatch AI <span className="text-gradient-bio">project</span></>} subtitle="Development of an Intelligent Biopolymer Drug-Delivery Patch with Real-Time Release Modeling." />
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-12 prose prose-invert prose-headings:font-display">
        <p>BioPatch AI is a research-grade platform that fuses pharmacokinetics, polymer science and machine learning into a single workflow for designing biodegradable drug-delivery patches. It targets transdermal and oral routes, optimizing release behaviour for individual patients while keeping environmental impact in check.</p>
        <h2>Why it matters</h2>
        <p>Most patches today are designed by trial and error. By combining physics-based kinetics with patient-aware ML, BioPatch AI shortens iteration time, surfaces overdose risks early, and recommends greener formulations.</p>
        <h2>Stack</h2>
        <ul>
          <li>Frontend: React 19, TanStack Start, Tailwind v4, Recharts, framer-motion</li>
          <li>Modelling: Higuchi-inspired kinetics + ML pipeline (sklearn / TF compatible)</li>
          <li>Storage: Lovable Cloud (Postgres) — pluggable</li>
        </ul>
        <p><Link to="/contact" className="text-primary">Contact the research team →</Link></p>
      </section>
    </>
  );
}
