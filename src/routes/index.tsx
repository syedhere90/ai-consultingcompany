import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Process } from "@/components/site/Process";
import { Services } from "@/components/site/Services";
import { Showcase } from "@/components/site/Showcase";
import { TrustStrip } from "@/components/site/TrustStrip";
import { BRAND_NAME } from "@/lib/site";

const DESCRIPTION =
  "One multidisciplinary team delivering web and mobile solutions, branding, digital growth, AI, Quantum Computing, and Fintech/Blockchain.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search): { services?: "creative" | "emerging" } => {
    const value = search["services"];
    return value === "creative" || value === "emerging" ? { services: value } : {};
  },
  head: () => ({
    meta: [
      { title: `${BRAND_NAME} — Digital Engineering & Emerging Tech` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${BRAND_NAME} — Digital Engineering & Emerging Tech` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Showcase />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
