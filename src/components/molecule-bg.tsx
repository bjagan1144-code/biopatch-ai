export function MoleculeBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <svg className="absolute -top-20 -right-20 h-[520px] w-[520px] animate-spin-slow opacity-40" viewBox="0 0 200 200" fill="none">
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.78 0.16 195)" />
            <stop offset="100%" stopColor="oklch(0.72 0.2 285)" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="100" rx="90" ry="36" stroke="url(#g1)" strokeWidth="0.6" />
        <ellipse cx="100" cy="100" rx="90" ry="36" stroke="url(#g1)" strokeWidth="0.6" transform="rotate(60 100 100)" />
        <ellipse cx="100" cy="100" rx="90" ry="36" stroke="url(#g1)" strokeWidth="0.6" transform="rotate(120 100 100)" />
        <circle cx="100" cy="100" r="4" fill="oklch(0.78 0.16 195)" />
      </svg>
      <div className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-bio/20 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
    </div>
  );
}
