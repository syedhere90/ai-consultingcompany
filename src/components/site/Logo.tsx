import { BRAND_NAME } from "@/lib/site";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" className="fill-foreground" />
      <rect x="8" y="8" width="7" height="7" rx="2" className="fill-background" />
      <rect x="17" y="8" width="7" height="7" rx="3.5" className="fill-brand" />
      <rect x="8" y="17" width="7" height="7" rx="3.5" className="fill-brand-indigo" />
      <rect x="17" y="17" width="7" height="7" rx="2" className="fill-background" />
    </svg>
  );
}

export function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-2.5">
      <LogoMark className="size-7 shrink-0" />
      <span className="max-w-[11rem] text-[13px] leading-tight font-semibold tracking-tight text-foreground sm:max-w-none sm:text-sm">
        {BRAND_NAME}
      </span>
    </a>
  );
}
