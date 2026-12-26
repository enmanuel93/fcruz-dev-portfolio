import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

interface PulsingDotProps {
  className?: string;
}

/** A green status dot with a ring that keeps expanding and fading. */
export const PulsingDot = ({ className }: PulsingDotProps): ReactElement => (
  <span className={cn("relative flex size-2.5 shrink-0 rounded-full", className)} aria-hidden="true">
    <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
    <span className="relative size-full rounded-full bg-success" />
  </span>
);
