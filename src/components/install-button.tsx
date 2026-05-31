import { useEffect, useState } from "react";
import { Download, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

type BIPEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function InstallButton() {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    // Detect already-installed (standalone) mode
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      // @ts-expect-error iOS Safari
      window.navigator.standalone === true;
    if (standalone) setInstalled(true);

    // iOS Safari has no beforeinstallprompt — show manual hint
    const ua = window.navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(ua) && !/crios|fxios/.test(ua);
    if (isIOS && !standalone) setIosHint(true);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) {
    return (
      <Button variant="ghost" size="sm" disabled className="gap-1.5">
        <Check className="h-4 w-4" /> Installed
      </Button>
    );
  }

  if (deferred) {
    return (
      <Button
        size="sm"
        variant="outline"
        className="gap-1.5"
        onClick={async () => {
          await deferred.prompt();
          const { outcome } = await deferred.userChoice;
          if (outcome === "accepted") setInstalled(true);
          setDeferred(null);
        }}
      >
        <Download className="h-4 w-4" /> Install App
      </Button>
    );
  }

  if (iosHint) {
    return (
      <Button
        size="sm"
        variant="outline"
        className="gap-1.5"
        onClick={() =>
          alert(
            "To install BioPatch AI on iOS:\n\n1. Tap the Share icon in Safari\n2. Choose 'Add to Home Screen'"
          )
        }
      >
        <Download className="h-4 w-4" /> Install
      </Button>
    );
  }

  return null;
}
