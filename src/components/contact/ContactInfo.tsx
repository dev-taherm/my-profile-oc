"use client";

import { Mail, MapPin, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon, FacebookIcon, WhatsappIcon } from "@/components/shared/Icons";
import { type SiteProfileData } from "@/lib/profile";

interface ContactInfoProps {
  dict: {
    contact: {
      info: {
        email: string;
        phone: string;
        location: string;
        availability: string;
      };
    };
  };
  profile: SiteProfileData;
}

export function ContactInfo({ dict, profile }: ContactInfoProps) {
  const contactRows = [
    {
      label: dict.contact.info.email,
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      ltr: true,
    },
    {
      label: dict.contact.info.phone,
      value: profile.whatsapp,
      href: `https://wa.me/${profile.whatsapp?.replace(/[^0-9]/g, "")}`,
      icon: WhatsappIcon,
      external: true,
      ltr: true,
    },
    {
      label: dict.contact.info.location,
      value: profile.location,
      icon: MapPin,
      ltr: false,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="tech-card p-6">
        <div className="mb-5 flex items-center justify-between border-b border-border/60 pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="text-muted-foreground">
            <span className="text-primary">{"//"}</span> channels
          </span>
          <span className="text-muted-foreground/60">03</span>
        </div>

        <div className="space-y-5">
          {contactRows.map((row) => {
            const Icon = row.icon;
            const content = (
              <div className="flex items-start gap-3">
                <div className="grid size-9 shrink-0 place-items-center rounded-md border border-primary/20 bg-primary/[0.06] text-primary">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                    {row.label}
                  </p>
                  <p className="mt-1 break-all text-sm font-medium text-foreground">
                    {row.ltr ? <bdi dir="ltr">{row.value}</bdi> : row.value}
                  </p>
                </div>
              </div>
            );

            return row.href ? (
              <a
                key={row.label}
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noopener noreferrer" : undefined}
                className="block transition-opacity hover:opacity-80"
              >
                {content}
              </a>
            ) : (
              <div key={row.label}>{content}</div>
            );
          })}
        </div>
      </div>

      <div className="tech-card p-6">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="size-4 text-primary" />
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground">
            {dict.contact.info.availability}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-5">
          {[
            { href: profile.github, label: "GitHub", icon: GithubIcon },
            { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
            { href: profile.instagram, label: "Instagram", icon: InstagramIcon },
            { href: profile.facebook, label: "Facebook", icon: FacebookIcon },
            { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
          ].map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href || "#"}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-9 place-items-center rounded-md border border-border/70 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/[0.06] hover:text-primary"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
