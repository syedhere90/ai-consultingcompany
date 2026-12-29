import { getRouteApi } from "@tanstack/react-router";

import { SERVICES, type ServiceCategory } from "@/lib/site";
import { cn } from "@/lib/utils";

import { ImagePlaceholder } from "./ImagePlaceholder";
import { SectionHeading } from "./SectionHeading";

const route = getRouteApi("/");

const TABS: { label: string; value: ServiceCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Digital & Creative", value: "creative" },
  { label: "Emerging Tech", value: "emerging" },
];

export function Services() {
  const { services } = route.useSearch();
  const navigate = route.useNavigate();
  const active: ServiceCategory | "all" = services ?? "all";
  const visible = SERVICES.filter((service) => active === "all" || service.category === active);

  return (
    <section id="services" className="border-y border-border bg-surface px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What We Build"
          description="Ten disciplines under one roof, from brand and product to the technologies shaping what comes next."
        />

        <div
          role="tablist"
          aria-label="Filter services"
          className="mt-10 inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-surface-strong p-1 backdrop-blur-md"
        >
          {TABS.map((tab) => {
            const selected = tab.value === active;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() =>
                  void navigate({
                    to: ".",
                    search: tab.value === "all" ? {} : { services: tab.value },
                    replace: true,
                    resetScroll: false,
                  })
                }
                className={cn(
                  "cursor-pointer rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap sm:px-4 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                  selected
                    ? "bg-brand text-brand-foreground"
                    : "text-muted-foreground hover:bg-surface-strong hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Keyed on the filter so the grid fades in each time the filter changes. */}
        <div
          key={active}
          className="mt-8 grid animate-in grid-flow-row-dense gap-4 duration-300 ease-out fade-in sm:grid-cols-2 lg:grid-cols-3 motion-reduce:animate-none"
        >
          {visible.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={cn(
                  "group glass flex rounded-2xl border border-border p-6 transition-colors duration-200 hover:border-brand-light/35 hover:bg-brand-light/5",
                  service.featured
                    ? "flex-col gap-6 sm:col-span-2 sm:flex-row sm:items-stretch"
                    : "flex-col",
                )}
              >
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors group-hover:bg-brand-soft group-hover:text-brand-light">
                    <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <span className="mt-auto pt-5 text-xs font-medium text-muted-foreground">
                    {service.category === "creative" ? "Digital & Creative" : "Emerging Tech"}
                  </span>
                </div>
                {service.featured && (
                  <ImagePlaceholder
                    compact
                    label="Thumbnail — 16:10"
                    className="aspect-[16/10] rounded-xl sm:w-1/2 sm:shrink-0"
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
