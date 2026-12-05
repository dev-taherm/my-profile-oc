import { type Locale } from "@/lib/constants";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  locale?: Locale;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="corner-frame relative mb-10 overflow-hidden rounded-2xl border border-border/60 bg-card px-6 py-10 md:mb-12 md:px-10 md:py-14">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="absolute -top-24 end-0 size-72 rounded-full bg-primary/[0.07] blur-[90px]"
      />

      <div className="relative">
        <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          <span className="text-primary">{"//"}</span>
          <span className="text-foreground">taher.mahram</span>
          <span className="h-px w-6 bg-border" />
          system.page
        </p>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {subtitle}
          </p>
        )}

        <div className="mt-8 flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/60">
          <span>local_session</span>
          <span className="h-px flex-1 bg-border/60" />
          <span>
            est. <span className="text-primary/70">2022</span>
          </span>
        </div>
      </div>
    </div>
  );
}
