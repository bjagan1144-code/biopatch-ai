import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Panel } from "@/components/ui-bits";
import { Mail, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({ meta: [{ title: "Contact — BioPatch AI" }] }),
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Talk to the <span className="text-gradient-bio">research team</span></>} />
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-10 grid gap-6 md:grid-cols-[1fr_320px]">
        <Panel title="Send a message">
          <form className="grid gap-3 text-sm">
            <input className="rounded-md bg-input border border-border px-3 py-2" placeholder="Your name" />
            <input className="rounded-md bg-input border border-border px-3 py-2" placeholder="Email" type="email" />
            <textarea rows={5} className="rounded-md bg-input border border-border px-3 py-2" placeholder="How can we help?" />
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-bio py-2.5 font-medium text-primary-foreground"><Send className="h-4 w-4" /> Send</button>
          </form>
        </Panel>
        <div className="space-y-3 text-sm">
          <div className="rounded-xl glass p-4 flex items-start gap-3"><Mail className="h-5 w-5 text-primary mt-0.5" /><div><div className="font-medium">Email</div><div className="text-muted-foreground">research@biopatch.ai</div></div></div>
          <div className="rounded-xl glass p-4 flex items-start gap-3"><MapPin className="h-5 w-5 text-primary mt-0.5" /><div><div className="font-medium">Lab</div><div className="text-muted-foreground">Bioengineering Dept., 4th floor</div></div></div>
        </div>
      </section>
    </>
  );
}
