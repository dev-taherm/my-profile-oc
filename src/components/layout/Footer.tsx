import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  FacebookIcon,
  WhatsappIcon,
} from "@/components/shared/Icons";
import { type Locale, navItems } from "@/lib/constants";
import { type SiteProfileData } from "@/lib/profile";
import { LogoMark } from "@/components/shared/LogoMark";

interface FooterProps {
  locale: Locale;
  dict: {
    footer: {
      copyright: string;
      privacy: string;
      terms: string;
    };
    nav: Record<string, string>;
    contact: {
      info: {
        availability: string;
      };
    };
  };
  profile: SiteProfileData;
}

export function Footer({ locale, dict, profile }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${profile.whatsapp?.replace(/[^0-9]/g, "")}`;

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-muted/20">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="absolute -top-40 end-1/4 size-96 rounded-full bg-primary/[0.04] blur-[100px]"
      />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-8 lg:py-20">
          <div className="max-w-sm">
            <Link href={`/${locale}`} className="group inline-flex items-center gap-3">
              <span className="relative grid size-10 place-items-center rounded-md border border-primary/30 bg-primary/[0.08] text-primary transition-colors group-hover:border-primary/60">
                <LogoMark className="size-7" />
                <span className="absolute -end-0.5 -top-0.5 size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-foreground">
                  taher.mahram
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                  {profile.title}
                </span>
              </span>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {profile.description}
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
              <span className="status-dot" />
              {dict.contact.info.availability}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              <span className="text-primary">{"//"}</span> index
            </p>
            <ul className="mt-5 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              <span className="text-primary">{"//"}</span> connect
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                { href: profile.github, label: "GitHub", icon: GithubIcon },
                { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
                { href: profile.instagram, label: "Instagram", icon: InstagramIcon },
                { href: profile.facebook, label: "Facebook", icon: FacebookIcon },
              ].map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Icon className="size-3.5" />
                    {label}
                    <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              <span className="text-primary">{"//"}</span> contact
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-start gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="mt-0.5 size-3.5 shrink-0 text-primary/70" />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              {profile.whatsapp && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <WhatsappIcon className="mt-0.5 size-3.5 shrink-0 text-primary/70" />
                    <span dir="ltr" className="break-all">{profile.whatsapp}</span>
                  </a>
                </li>
              )}
              {profile.phone && (
                <li>
                  <a
                    href={`tel:${profile.phone.replace(/[^0-9+]/g, "")}`}
                    className="group flex items-start gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Phone className="mt-0.5 size-3.5 shrink-0 text-primary/70" />
                    <span dir="ltr" className="break-all">{profile.phone}</span>
                  </a>
                </li>
              )}
              {profile.location && (
                <li className="flex items-start gap-2.5 text-muted-foreground">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary/70" />
                  <span>{profile.location}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border/60 py-5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground md:flex-row md:items-center md:justify-between md:text-[10px]">
          <p>
            © {year} {profile.name}. {dict.footer.copyright}
          </p>
          <nav className="flex items-center gap-5">
            <Link href={`/${locale}/privacy`} className="transition-colors hover:text-foreground">
              {dict.footer.privacy}
            </Link>
            <Link href={`/${locale}/terms`} className="transition-colors hover:text-foreground">
              {dict.footer.terms}
            </Link>
          </nav>
          <p className="flex items-center gap-2 text-muted-foreground/70">
            <span className="status-dot" />
            built with next.js · tailwind · prisma
          </p>
        </div>
      </div>
    </footer>
  );
}
