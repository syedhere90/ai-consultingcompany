import { BRAND_NAME, NAV_LINKS, SERVICE_TITLES } from "@/lib/site";

import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-7 shrink-0" />
            <span className="text-sm font-semibold tracking-tight text-foreground">
              {BRAND_NAME}
            </span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-8">
          {SERVICE_TITLES.map((title) => (
            <li key={title}>
              <a
                href="#services"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs text-muted-foreground">
          © 2026 {BRAND_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
