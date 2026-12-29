import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ImagePlaceholder } from "./ImagePlaceholder";

export function Hero() {
  return (
    <section id="top" className="hero-glow px-5 pt-16 pb-20 sm:pt-24 lg:px-8 lg:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-strong px-3.5 backdrop-blur-md py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-muted-foreground" aria-hidden />
            Digital Engineering &amp; Emerging Tech
          </span>
          <h1 className="mt-7 text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-5xl lg:text-6xl">
            Build, design, and scale modern digital products.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            One multidisciplinary team delivering full-stack web &amp; mobile solutions, branding,
            digital growth, AI, Quantum Computing, and Fintech/Blockchain.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="brand" size="pill-lg" className="w-full sm:w-auto">
              <a href="#contact">
                Book a Consultation
                <ArrowRight aria-hidden />
              </a>
            </Button>
            <Button asChild variant="pill-outline" size="pill-lg" className="w-full sm:w-auto">
              <a href="#services">Explore Services</a>
            </Button>
          </div>
        </div>

        <ImagePlaceholder
          label="Image Placeholder — 16:9"
          className="mt-14 aspect-[16/9] rounded-3xl sm:mt-20"
        />
      </div>
    </section>
  );
}
