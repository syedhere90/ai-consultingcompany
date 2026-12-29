const TECHNOLOGIES = ["OpenAI", "Next.js", "AWS", "Python", "Blockchain", "Quantum R&D"];

/** Monochrome strip of the core technologies, shown right below the hero. */
export function TrustStrip() {
  return (
    <section aria-label="Core technologies" className="border-t border-border px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-10">
        <p className="shrink-0 text-xs font-medium tracking-wide text-muted-foreground/70 uppercase">
          Core technologies
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:gap-x-12">
          {TECHNOLOGIES.map((name) => (
            <li key={name} className="text-sm font-medium tracking-tight text-muted-foreground">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
