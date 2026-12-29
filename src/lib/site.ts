import {
  BarChart3,
  Bot,
  Atom,
  Cloud,
  Globe,
  Landmark,
  Megaphone,
  Palette,
  ShoppingCart,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export const BRAND_NAME = "International Visa Consultancy Website Demo";
export const CONTACT_EMAIL = "info@example.com";

export type ServiceCategory = "creative" | "emerging";

export interface Service {
  title: string;
  description: string;
  category: ServiceCategory;
  icon: LucideIcon;
  featured?: true;
}

export const SERVICES: Service[] = [
  {
    title: "Graphic Design",
    description: "Logos, brand visuals, and marketing assets crafted for clarity and impact.",
    category: "creative",
    icon: Palette,
  },
  {
    title: "Website Development",
    description: "Fast, responsive websites and scalable platforms tailored to your goals.",
    category: "creative",
    icon: Globe,
    featured: true,
  },
  {
    title: "Mobile App Development",
    description: "Intuitive iOS and Android apps built from concept to launch.",
    category: "creative",
    icon: Smartphone,
  },
  {
    title: "Social Media Marketing",
    description: "Data-driven strategies and content that grow your audience and engagement.",
    category: "creative",
    icon: Megaphone,
  },
  {
    title: "E-Commerce",
    description: "High-converting online stores with smooth checkout and inventory workflows.",
    category: "creative",
    icon: ShoppingCart,
  },
  {
    title: "Amazon Seller",
    description: "Marketplace setup, listing optimization, advertising, and account growth.",
    category: "creative",
    icon: BarChart3,
  },
  {
    title: "SEO & Cloud Computing",
    description: "Search visibility optimization and reliable cloud infrastructure.",
    category: "creative",
    icon: Cloud,
  },
  {
    title: "AI (Artificial Intelligence)",
    description: "Custom AI workflows, LLM integrations, automation, and intelligent tools.",
    category: "emerging",
    icon: Bot,
    featured: true,
  },
  {
    title: "QC (Quantum Computing)",
    description: "Quantum readiness advisory, algorithm prototyping, and next-gen R&D.",
    category: "emerging",
    icon: Atom,
  },
  {
    title: "Fintech / Blockchain",
    description: "Secure payment systems, smart contracts, decentralized apps, and ledger solutions.",
    category: "emerging",
    icon: Landmark,
  },
];

export const SERVICE_TITLES = SERVICES.map((service) => service.title);

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;
