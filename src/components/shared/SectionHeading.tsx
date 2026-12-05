import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 md:mb-14", className)}>
      <div className="mb-8 flex items-center gap-3 border-t border-border/60 pt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground sm:mb-10">
        <span className="text-primary">{"//"}</span>
        <span className="text-foreground">{index}</span>
        <span className="h-px w-6 bg-border" />
        <span>{label}</span>
        <span className="ms-auto hidden h-1.5 w-1.5 rounded-full bg-primary/60 sm:block" />
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-[2.75rem] lg:leading-[1.05]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}

interface SectionLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionLink({ href, children, className }: SectionLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary",
        className
      )}
    >
      {children}
      <span className="grid size-7 place-items-center rounded-full border border-border/70 transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:text-primary">
        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
