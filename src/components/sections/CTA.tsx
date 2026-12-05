"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/shared/Icons";
import { type Locale } from "@/lib/constants";
import { type SiteProfileData } from "@/lib/profile";

interface CTAProps {
  locale: Locale;
  dict: {
    home: {
      cta: { title: string; subtitle: string; button: string };
    };
  };
  profile: SiteProfileData;
}

export function CTA({ dict, profile }: CTAProps) {
  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="corner-frame relative overflow-hidden rounded-2xl border border-primary/20 bg-card px-6 py-12 md:px-14 md:py-16"
        >
          <div aria-hidden className="tech-grid absolute inset-0 opacity-60" />
          <div
            aria-hidden
            className="absolute -top-32 end-0 size-[28rem] rounded-full bg-primary/[0.08] blur-[110px]"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />

          <div className="relative">
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              <span className="text-primary">{"//"}</span>
              <span className="text-foreground">06</span>
              <span className="h-px w-6 bg-border" />
              contact
            </p>

            <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
                  {dict.home.cta.title}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {dict.home.cta.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  className="group/button h-11 rounded-full px-6 font-mono text-[11px] uppercase tracking-[0.16em]"
                  render={
                    <a
                      href={`https://wa.me/${profile.whatsapp?.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <WhatsappIcon className="me-2 size-4" />
                  {dict.home.cta.button}
                  <ArrowUpRight className="ms-2 size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-full border-border/80 bg-background/40 px-6 font-mono text-[11px] uppercase tracking-[0.16em]"
                  render={<a href={`mailto:${profile.email}`} />}
                >
                  <Mail className="me-2 size-4" />
                  email
                </Button>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border/60 pt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground md:text-[10px]">
              <span>
                response_time <span className="text-primary">&lt; 24h</span>
              </span>
              <span className="hidden h-3 w-px bg-border sm:block" />
              <span className="flex items-center gap-2">
                <span className="status-dot" /> channels: whatsapp · email
              </span>
              <span className="hidden h-3 w-px bg-border sm:block" />
              <span>remote / worldwide</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
