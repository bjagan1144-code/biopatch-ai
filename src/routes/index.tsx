import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MoleculeBackground } from "@/components/molecule-bg";
import { Activity, Brain, FlaskConical, Leaf, LineChart, Shield, Sparkles, Zap, LogIn, UserPlus, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { PageHero, Panel } from "@/components/ui-bits";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "BioPatch AI — Real-Time Biopolymer Drug Release Modeling" },
      { name: "description", content: "Simulate, predict and optimize controlled drug release from biodegradable biopolymer patches with AI." },
    ],
  }),
});

function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return <Home />;
}

function AuthPage() {
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (user) navigate({ to: "/dashboard" }); }, [user, navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setInfo(null); setBusy(true);
    if (mode === "signin") {
      const { error } = await signIn(email, password);
      if (error) setError(error);
    } else {
      const { error } = await signUp(email, password, fullName, organization);
      if (error) setError(error);
      else setInfo("Account created. Check your email to confirm, then sign in.");
    }
    setBusy(false);
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-bio mb-4 shadow-lg ring-1 ring-white/10">
            <Activity className="h-6 w-6 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            BioPatch <span className="text-gradient-bio">AI</span>
          </h1>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Bio · Predict · Deliver
          </p>
        </div>

        <div className="glass-strong rounded-2xl p-10 border border-border/50 shadow-2xl space-y-6">
          <div className="space-y-1.5 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {mode === "signin" ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {mode === "signin"
                ? "Enter your credentials below to access your researcher portal"
                : "Enter your information below to register a new account"}
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4 text-sm">
            {mode === "signup" && (
              <>
                <Field label="Full name">
                  <input className="inp" value={fullName} onChange={e => setFullName(e.target.value)} required placeholder="Jane Doe" />
                </Field>
                <Field label="Organization">
                  <input className="inp" value={organization} onChange={e => setOrganization(e.target.value)} placeholder="Lab / Institution" />
                </Field>
              </>
            )}
            
            <Field label="Email Address">
              <input className="inp" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" placeholder="name@organization.org" />
            </Field>
            
            <Field label="Password">
              <input className="inp" type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} autoComplete={mode === "signin" ? "current-password" : "new-password"} placeholder="••••••••" />
            </Field>

            {error && <div className="text-xs text-destructive font-medium">{error}</div>}
            {info && <div className="text-xs text-accent font-medium">{info}</div>}

            <button disabled={busy} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-bio py-3.5 font-semibold text-primary-foreground ring-glow disabled:opacity-60 transition cursor-pointer hover:opacity-90 text-sm mt-2">
              {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : mode === "signin" ? <LogIn className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}
              {mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="text-center text-xs text-muted-foreground pt-1 border-t border-border/30">
            {mode === "signin" ? (
              <>New to the platform? <button type="button" onClick={() => { setMode("signup"); setError(null); }} className="text-primary hover:underline font-semibold">Create an account</button></>
            ) : (
              <>Already have an account? <button type="button" onClick={() => { setMode("signin"); setError(null); }} className="text-primary hover:underline font-semibold">Sign in instead</button></>
            )}
          </div>
        </div>
      </div>
      <style>{`.inp{width:100%;background:oklch(0.24 0.03 240 / 0.6);border:1px solid oklch(0.32 0.03 240 / 0.5);color:var(--foreground);border-radius:10px;padding:12px 14px;font-size:14px;outline:none;transition:border-color 0.2s;}.inp:focus{border-color:oklch(0.7 0.18 160);}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</div>{children}</label>;
}


function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <MoleculeBackground />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-28 md:pt-28 md:pb-36">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Intelligent Biopolymer Drug-Delivery Platform · v1.0
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[1.05]">
              Predict drug release. <br />
              <span className="text-gradient-bio">Engineer the perfect patch.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              BioPatch AI combines pharmacokinetics, polymer science and machine learning to simulate
              transdermal & oral biopolymer patches in real time — from molecular diffusion to
              personalized dosing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/simulator" className="inline-flex h-12 items-center gap-2 rounded-lg bg-gradient-bio px-6 font-medium text-primary-foreground ring-glow hover:scale-[1.02] transition">
                <Sparkles className="h-4 w-4" /> Run a Simulation
              </Link>
              <Link to="/dashboard" className="inline-flex h-12 items-center gap-2 rounded-lg glass-strong px-6 font-medium hover:bg-white/5">
                <LineChart className="h-4 w-4" /> View AI Dashboard
              </Link>
            </div>

            <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl">
              {[
                ["94.3%", "Model accuracy"],
                ["12+", "Polymer blends"],
                ["<200ms", "Sim latency"],
                ["ISO-ready", "Reports"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl md:text-3xl font-bold text-gradient-bio">{v}</dt>
                  <dd className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{l}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">Capabilities</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold">A research-grade pipeline, end to end</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="group relative rounded-2xl glass p-6 hover:ring-1 hover:ring-primary/40 transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-bio text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="rounded-3xl glass-strong p-8 md:p-14 overflow-hidden relative ring-bio">
          <div className="absolute inset-0 bg-gradient-bio opacity-10" />
          <div className="relative grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">Built for the next generation of personalized medicine.</h2>
              <p className="mt-4 text-muted-foreground">Patient-aware kinetics, sustainability scoring, AI-recommended polymer blends — all in a single workflow your lab can actually ship.</p>
              <Link to="/personalized" className="mt-6 inline-flex items-center gap-2 text-primary font-medium">Explore personalized medicine →</Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { i: Leaf, l: "Biodegradable scoring" },
                { i: Brain, l: "Predictive ML core" },
                { i: Shield, l: "Overdose risk alerts" },
                { i: Zap, l: "Real-time simulation" },
              ].map(({ i: I, l }) => (
                <div key={l} className="rounded-xl glass p-4 flex items-center gap-3">
                  <I className="h-5 w-5 text-primary" /> <span className="text-sm">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const FEATURES = [
  { icon: FlaskConical, title: "Multi-parameter Simulator", desc: "Drug, polymer, thickness, pH, temperature, humidity, patient profile — every variable that matters." },
  { icon: Brain, title: "ML Predictive Core", desc: "Regression and classification models with feature-importance and confidence intervals." },
  { icon: LineChart, title: "Live Release Dashboard", desc: "Animated release vs. time, polymer degradation, diffusion and environmental telemetry." },
  { icon: Activity, title: "Personalized Dosing", desc: "Patient-specific kinetics by age, weight and metabolism for safe controlled release." },
  { icon: Leaf, title: "Sustainability Scoring", desc: "Biodegradability timelines and eco impact for every polymer blend you test." },
  { icon: Shield, title: "Safety & Overdose Alerts", desc: "Risk classification with actionable recommendations for safer formulations." },
];
