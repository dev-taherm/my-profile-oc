import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

/**
 * Terminal-prompt monogram: a bold "T" followed by a cursor bar.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6", className)}
    >
      <path d="M12 18.5H38" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <path d="M25 18.5V45.5" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <rect x="41.5" y="43" width="14.5" height="6.5" rx="3" fill="currentColor" />
    </svg>
  );
}
