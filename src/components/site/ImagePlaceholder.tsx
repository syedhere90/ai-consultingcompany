import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label: string;
  className?: string;
  compact?: boolean;
}

/** Empty, styled frame that marks where a real image goes later. */
export function ImagePlaceholder({ label, className, compact = false }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex w-full flex-col items-center justify-center gap-2 border border-dashed border-dash bg-surface-strong text-muted-foreground backdrop-blur-md",
        className,
      )}
    >
      <ImageIcon className={compact ? "size-4" : "size-5"} strokeWidth={1.5} aria-hidden />
      <span className={cn("px-4 text-center font-medium", compact ? "text-[11px]" : "text-xs")}>
        {label}
      </span>
    </div>
  );
}
