/**
 * Abstract, on-brand hero illustration: a stylized dark "terminal" that echoes
 * the logo's `>` prompt and `_` cursor. Pure markup + CSS (no images), and
 * decorative — hidden from assistive tech.
 */
const lines: Array<[string, string]> = [
  ["build", "software products"],
  ["automate", "manual workflows"],
  ["apply", "practical AI"],
  ["operate", "digital ventures"],
];

export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-lime/20 blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-ink-strong/30 bg-ink-strong text-white shadow-[0_30px_60px_-25px_rgba(43,52,60,0.55)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-lime" />
          <span className="ml-2 font-mono text-xs text-muted-invert">
            altfred — ~/ventures
          </span>
        </div>
        <div className="space-y-2.5 p-5 font-mono text-sm">
          {lines.map(([cmd, arg], i) => (
            <p key={cmd} className="flex flex-wrap gap-2">
              <span className="text-lime">&gt;</span>
              <span className="text-white">{cmd}</span>
              <span className="text-muted-invert">{arg}</span>
              {i === lines.length - 1 && (
                <span className="animate-blink text-lime">_</span>
              )}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
