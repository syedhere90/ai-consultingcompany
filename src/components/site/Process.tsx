import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Strategy & Planning",
    description: "Goals, scope, and a roadmap everyone agrees on before work begins.",
  },
  {
    number: "02",
    title: "UI/UX Design",
    description: "Flows, wireframes, and polished interfaces validated early.",
  },
  {
    number: "03",
    title: "Agile Development",
    description: "Short iterations with working software at every checkpoint.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description: "A measured release, followed by monitoring and steady improvement.",
  },
];

export function Process() {
  return (
    <section id="process" className="border-y border-border bg-surface px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Process" title="How We Work" />

        <ol className="mt-12 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4 lg:border-t-0">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="border-b border-border py-8 sm:px-6 sm:odd:border-r sm:odd:pl-0 lg:border-r lg:border-b-0 lg:px-8 lg:py-2 lg:first:pl-0 lg:last:border-r-0 lg:odd:pl-8 lg:first:odd:pl-0"
            >
              <span className="font-mono text-sm font-medium text-brand-light">{step.number}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
