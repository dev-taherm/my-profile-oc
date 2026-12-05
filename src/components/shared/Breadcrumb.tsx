import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { type Locale } from "@/lib/constants";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  locale: Locale;
}

export function Breadcrumb({ items, locale }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 w-fit">
      <ol className="flex flex-wrap items-center gap-1.5 rounded-md border border-border/60 bg-card/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground md:text-[10px]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={`h-3 w-3 shrink-0 text-primary/40 ${locale === "ar" ? "rotate-180" : ""}`}
                />
              )}
              {isLast || !item.href ? (
                <span className="font-medium text-foreground">{item.label}</span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
