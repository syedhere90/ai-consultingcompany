import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import { ImagePlaceholder } from "./ImagePlaceholder";
import { SectionHeading } from "./SectionHeading";

const ROWS = [
  {
    label: "Product delivery",
    title: "From Concept to Production",
    description:
      "We shape the idea into a clear interface, engineer it on a dependable stack, and take it through launch with one continuous workflow.",
    points: ["UI/UX design and prototyping", "Full-stack web engineering", "Release, monitoring, and handover"],
  },
  {
    label: "Applied research",
    title: "Applied Emerging Technologies",
    description:
      "We bring AI, Quantum Computing, and Fintech/Blockchain out of the lab and into the platforms your business already runs on.",
    points: ["AI workflows and LLM integrations", "Quantum readiness and prototyping", "Payments, smart contracts, and ledgers"],
  },
];

export function Showcase() {
  return (
    <section id="work" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Work"
          title="Featured Showcase"
          description="How the disciplines come together on real engagements."
        />

        <div className="mt-14 space-y-16 lg:space-y-24">
          {ROWS.map((row, index) => (
            <div key={row.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={cn(index % 2 === 1 && "lg:order-2")}>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {row.label}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                  {row.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {row.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {row.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-strong text-foreground">
                        <Check className="size-3" strokeWidth={2.5} aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <ImagePlaceholder
                label="Visual Area — Drop Image Here (4:3)"
                className="aspect-[4/3] rounded-3xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
