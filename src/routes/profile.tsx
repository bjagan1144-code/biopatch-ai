import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/client";
import { PageHero, Panel } from "@/components/ui-bits";
import { Loader2, Save, Shield } from "lucide-react";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
  head: () => ({ meta: [{ title: "Profile — BioPatch AI" }] }),
});

function ProfilePage() {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [loading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("full_name, organization").eq("id", user.id).maybeSingle()
      .then(({ data }) => {
        setFullName(data?.full_name ?? "");
        setOrganization(data?.organization ?? "");
      });
  }, [user]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setBusy(true); setMsg(null);
    const { error } = await supabase.from("profiles").upsert({
      id: user.id, full_name: fullName, organization, updated_at: new Date().toISOString(),
    });
    setMsg(error ? error.message : "Saved");
    setBusy(false);
  }

  if (loading || !user) return null;

  return (
    <>
      <PageHero eyebrow="Account" title={<>Your <span className="text-gradient-bio">profile</span></>} subtitle="Manage your researcher profile and view your access role." />
      <section className="mx-auto max-w-2xl px-4 sm:px-6 pb-16 grid gap-6">
        <Panel title="Identity">
          <div className="text-sm space-y-2">
            <div className="flex justify-between"><span className="text-muted-foreground">Email</span><span className="font-mono">{user.email}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Role</span><span className="inline-flex items-center gap-1 text-primary uppercase tracking-wider text-xs"><Shield className="h-3 w-3" />{role}</span></div>
          </div>
        </Panel>

        <Panel title="Profile details">
          <form onSubmit={save} className="space-y-3 text-sm">
            <label className="block">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Full name</div>
              <input className="inp" value={fullName} onChange={e => setFullName(e.target.value)} />
            </label>
            <label className="block">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Organization</div>
              <input className="inp" value={organization} onChange={e => setOrganization(e.target.value)} />
            </label>
            {msg && <div className="text-xs text-accent">{msg}</div>}
            <button disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-gradient-bio px-4 py-2 text-sm font-medium text-primary-foreground ring-glow disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save
            </button>
          </form>
        </Panel>
      </section>
      <style>{`.inp{width:100%;background:oklch(0.24 0.03 240 / 0.6);border:1px solid oklch(0.32 0.03 240 / 0.5);color:var(--foreground);border-radius:8px;padding:8px 10px;font-size:13px;}`}</style>
    </>
  );
}
