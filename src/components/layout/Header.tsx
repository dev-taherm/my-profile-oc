"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Globe, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Locale, navItems, localeNames, locales } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/shared/LogoMark";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  locale: Locale;
  dict: {
    nav: Record<string, string>;
    contact: {
      info: {
        availability: string;
      };
    };
  };
}

export function Header({ locale, dict }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const getPathWithoutLocale = () => {
    const segments = pathname.split("/");
    segments.shift();
    if (locales.includes(segments[0] as Locale)) {
      segments.shift();
    }
    return "/" + segments.join("/");
  };

  const currentPath = getPathWithoutLocale();

  const getLocalizedPath = (href: string, targetLocale: Locale) => {
    return `/${targetLocale}${href === "/" ? "" : href}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="hidden border-b border-border/50 bg-background md:block">
        <div className="container mx-auto flex h-8 items-center justify-between px-4 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground md:px-6">
          <div className="flex items-center gap-2.5">
            <span className="status-dot" />
            <span className="text-foreground/80">{dict.contact.info.availability}</span>
          </div>
          <div className="flex items-center gap-5">
            <span>15.35°N / 44.20°E</span>
            <span className="text-primary/80">GMT+3</span>
            <span className="text-muted-foreground/60">portfolio / 2026</span>
          </div>
        </div>
      </div>

      <div className="border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 md:px-6">
          <Link
            href={`/${locale}`}
            className="group flex shrink-0 items-center gap-3"
            aria-label="Taher Mahram — Home"
          >
            <span className="relative grid size-9 place-items-center rounded-md border border-primary/30 bg-primary/[0.08] text-primary transition-colors group-hover:border-primary/60 group-hover:bg-primary/[0.12]">
              <LogoMark className="size-6" />
              <span className="absolute -end-0.5 -top-0.5 size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
            </span>
            <span className="hidden flex-col leading-none lg:flex">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
                taher.mahram
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                software engineer
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className={cn(
                    "relative rounded-full px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors xl:px-3.5 xl:text-[10px]",
                    isActive
                      ? "bg-primary/[0.08] text-primary ring-1 ring-primary/20"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <span className="me-1.5 inline-block size-1 rounded-full bg-primary align-middle" />
                  )}
                  {dict.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 gap-1.5 rounded-full px-2.5 font-mono text-[10px] uppercase tracking-[0.14em]"
                  />
                }
              >
                <Globe className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{locale}</span>
                <span className="sr-only">Language</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-36">
                {locales.map((l) => (
                  <DropdownMenuItem
                    key={l}
                    render={<Link href={getLocalizedPath(currentPath, l)} />}
                  >
                    {localeNames[l]}
                    {l === locale && " ✓"}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {currentPath !== "/contact" && (
              <Button
                size="sm"
                className="ms-1 hidden h-9 rounded-full px-4 font-mono text-[10px] uppercase tracking-[0.14em] lg:inline-flex"
                render={<Link href={`/${locale}/contact`} />}
              >
                {dict.nav.contact}
                <ArrowUpRight className="ms-1.5 size-3.5" />
              </Button>
            )}

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full md:hidden"
                  />
                }
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </SheetTrigger>
              <SheetContent
                side={locale === "ar" ? "right" : "left"}
                className="w-[85vw] max-w-sm border-border/60 bg-background/95 backdrop-blur-xl"
              >
                <div className="flex h-full flex-col p-6 pt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                    <span className="text-primary">{"//"}</span> navigation
                  </p>

                  <nav className="mt-6 flex flex-col" aria-label="Mobile navigation">
                    {navItems.map((item, index) => {
                      const isActive = currentPath === item.href;
                      return (
                        <Link
                          key={item.key}
                          href={`/${locale}${item.href}`}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "group flex items-center gap-4 border-b border-border/50 py-3.5 transition-colors",
                            isActive ? "text-primary" : "text-foreground hover:text-primary"
                          )}
                        >
                          <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-lg font-medium">{dict.nav[item.key]}</span>
                          <ArrowUpRight className="ms-auto size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </Link>
                      );
                    })}
                  </nav>

                  <div className="mt-auto space-y-4 border-t border-border/60 pt-5">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      <span className="status-dot" />
                      {dict.contact.info.availability}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        theme
                      </span>
                      <ThemeToggle />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
