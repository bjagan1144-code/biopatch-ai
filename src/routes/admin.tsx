import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth, type AppRole } from "@/hooks/use-auth";
import { supabase } from "@/integrations/client";
import { PageHero, Panel } from "@/components/ui-bits";
import { Database, FileUp, Play, Shield, Users } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: Admin,
  head: () => ({ meta: [{ title: "Admin Panel — BioPatch AI" }] }),
});

type ProfileRow = {
  id: string;
  full_name: string | null;
  organization: string | null;
  user_roles: { role: AppRole }[] | null;
};

function Admin() {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();
  const [rows, setRows] = useState<ProfileRow[]>([]);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    if (!user) navigate({ to: "/auth" });
    else if (role !== "admin") navigate({ to: "/dashboard" });
  }, [loading, user, role, navigate]);

  useEffect(() => {
    if (role !== "admin") return;
    void loadUsers();
  }, [role]);

  async function loadUsers() {
    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, organization, user_roles(role)")
      .order("created_at", { ascending: false });
    setRows((data as unknown as ProfileRow[]) ?? []);
  }

  async function setUserRole(userId: string, newRole: AppRole) {
    setBusy(userId);
    await supabase.from("user_roles").delete().eq("user_id", userId);
    await supabase.from("user_roles").insert({ user_id: userId, role: newRole });
    await loadUsers();
    setBusy(null);
  }

  if (loading || role !== "admin") return null;

  return (
    <>
      <PageHero eyebrow="Admin" title={<>Researcher <span className="text-gradient-bio">control panel</span></>} subtitle="Manage roles, datasets, model training and simulation history." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid gap-6 md:grid-cols-2">
        <Panel title="Users & roles">
          <div className="flex items-center gap-3 mb-3"><Users className="h-5 w-5 text-primary" /><span className="text-sm">{rows.length} registered</span></div>
          <ul className="text-sm divide-y divide-border/50">
            {rows.map(r => {
              const userRole: AppRole = (r.user_roles?.[0]?.role as AppRole) ?? "viewer";
              return (
                <li key={r.id} className="py-2.5 grid grid-cols-[1fr_auto] gap-2 items-center">
                  <div className="min-w-0">
                    <div className="truncate font-medium">{r.full_name || "—"}</div>
                    <div className="truncate text-xs text-muted-foreground">{r.organization || "—"}</div>
                  </div>
                  <select
                    disabled={busy === r.id}
                    value={userRole}
                    onChange={e => setUserRole(r.id, e.target.value as AppRole)}
                    className="text-xs rounded-md bg-card/60 border border-border/60 px-2 py-1.5 capitalize"
                  >
                    <option value="admin">admin</option>
                    <option value="researcher">researcher</option>
                    <option value="viewer">viewer</option>
                  </select>
                </li>
              );
            })}
            {rows.length === 0 && <li className="py-3 text-xs text-muted-foreground">No users yet.</li>}
          </ul>
          <p className="mt-3 text-[11px] text-muted-foreground inline-flex items-center gap-1"><Shield className="h-3 w-3" /> Role changes take effect on the user's next page load.</p>
        </Panel>

        <Panel title="Dataset management" action={<button className="inline-flex items-center gap-1.5 text-xs rounded-md bg-gradient-bio text-primary-foreground px-3 py-1.5"><FileUp className="h-3.5 w-3.5" /> Upload CSV</button>}>
          <div className="rounded-xl border-2 border-dashed border-border/60 p-8 text-center text-sm text-muted-foreground">
            <Database className="mx-auto h-8 w-8 text-primary mb-2" />
            Drop a biomedical CSV here, or click upload. Schema auto-detected.
          </div>
          <ul className="mt-4 text-sm divide-y divide-border/50">
            {["insulin_chitosan_v3.csv", "plga_pain_cohort.csv", "alginate_humidity_240h.csv"].map(f => (
              <li key={f} className="flex justify-between py-2"><span className="font-mono text-xs">{f}</span><span className="text-xs text-muted-foreground">imported</span></li>
            ))}
          </ul>
        </Panel>

        <Panel title="Model training" action={<button className="inline-flex items-center gap-1.5 text-xs rounded-md bg-gradient-bio text-primary-foreground px-3 py-1.5"><Play className="h-3.5 w-3.5" /> Train</button>}>
          <div className="space-y-3 text-sm">
            <Row k="Active model" v="GBR · v2.4" />
            <Row k="Last trained" v="6 hours ago" />
            <Row k="Train R²" v="0.94" />
            <Row k="Validation R²" v="0.91" />
            <Row k="Status" v={<span className="text-accent">healthy</span>} />
          </div>
        </Panel>

        <Panel title="Simulation history">
          <ul className="text-sm divide-y divide-border/50 font-mono">
            {[["#A93F","Insulin/Chitosan","94.1%","2 min ago"],["#A93E","Ibuprofen/PLGA","89.7%","18 min"],["#A93D","Lidocaine/Alginate","92.4%","1 h"],["#A93C","Nicotine/PLA","87.0%","3 h"]].map(([id,n,r,t]) => (
              <li key={id} className="grid grid-cols-4 py-2 text-xs"><span className="text-primary">{id}</span><span>{n}</span><span>{r}</span><span className="text-muted-foreground text-right">{t}</span></li>
            ))}
          </ul>
        </Panel>
      </section>
    </>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{k}</span><span className="font-mono">{v}</span></div>;
}
