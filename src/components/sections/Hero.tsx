"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  FacebookIcon,
  WhatsappIcon,
} from "@/components/shared/Icons";
import { Button } from "@/components/ui/button";
import { type Locale } from "@/lib/constants";
import { type SiteProfileData } from "@/lib/profile";

interface HeroProps {
  locale: Locale;
  dict: {
    hero: {
      greeting: string;
      name: string;
      title: string;
      subtitle: string;
      description: string;
      cta_projects: string;
      cta_contact: string;
      cta_resume: string;
    };
    stats: {
      experience: string;
      projects: string;
      technologies: string;
    };
    contact: {
      info: {
        availability: string;
      };
    };
  };
  profile: SiteProfileData;
}

function TypeLine({ text, delay = 900 }: { text: string; delay?: number }) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let index = 0;
    let interval: number | undefined;

    const start = window.setTimeout(() => {
      if (reduceMotion) {
        setOutput(text);
        return;
      }

      interval = window.setInterval(() => {
        index += 1;
        setOutput(text.slice(0, index));
        if (index >= text.length && interval) window.clearInterval(interval);
      }, 55);
    }, reduceMotion ? 0 : delay);

    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
  }, [delay, text]);

  return <span>{output || "\u00A0"}</span>;
}

export function Hero({ locale, dict, profile }: HeroProps) {
  const dir = locale === "ar" ? -1 : 1;

  const metrics = [
    { value: profile.statsExperience || "3+", label: dict.stats.experience },
    { value: profile.statsProjects || "10+", label: dict.stats.projects },
    { value: profile.statsTech || "15+", label: dict.stats.technologies },
  ];

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div aria-hidden className="tech-grid hero-fade absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="absolute -top-40 end-[-12%] size-[34rem] rounded-full bg-primary/[0.07] blur-[130px]"
      />
      <div
        aria-hidden
        className="absolute bottom-0 start-1/3 size-80 rounded-full bg-cyan-400/[0.04] blur-[100px]"
      />

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-24 xl:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -32 * dir }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-primary backdrop-blur-sm"
            >
              <span className="status-dot" />
              <span>{dict.contact.info.availability}</span>
              <span className="hidden h-3 w-px bg-primary/25 sm:block" />
              <span className="hidden text-muted-foreground sm:block">{profile.location}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.5 }}
              className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
            >
              <span className="text-primary">~/</span>
              taher-mahram <span className="text-primary">$</span> {dict.hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[clamp(3.2rem,7vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.055em]"
            >
              {dict.hero.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6 }}
              className="mt-5 flex max-w-xl flex-wrap items-center gap-x-2 font-mono text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              <span className="text-primary">&gt;</span>
              <span className="text-foreground/90">{dict.hero.title}</span>
              <span className="cursor-blink inline-block h-[1em] w-[0.55ch] translate-y-[0.12em] bg-primary" />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-foreground/85 md:text-lg"
            >
              {dict.hero.subtitle}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.6 }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground"
            >
              {dict.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button
                size="lg"
                className="group/button h-11 rounded-full px-6 font-mono text-[11px] uppercase tracking-[0.16em]"
                render={<Link href={`/${locale}/projects`} />}
              >
                {dict.hero.cta_projects}
                <ArrowUpRight className="ms-2 size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-11 rounded-full border-border/80 bg-background/40 px-6 font-mono text-[11px] uppercase tracking-[0.16em] backdrop-blur-sm"
                render={
                  <a
                    href={`https://wa.me/${profile.whatsapp?.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <WhatsappIcon className="me-2 size-4" />
                {dict.hero.cta_contact}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                {"// connect"}
              </span>
              <span className="h-px w-8 bg-border" />
              <div className="flex items-center gap-1.5">
                {[
                  { href: profile.github, label: "GitHub", icon: GithubIcon },
                  { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
                  { href: profile.instagram, label: "Instagram", icon: InstagramIcon },
                  { href: profile.facebook, label: "Facebook", icon: FacebookIcon },
                ].map(({ href, label, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href || "#"}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-9 place-items-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/[0.06] hover:text-primary"
                  >
                    <Icon className="size-4" />
                  </Link>
                ))}
                <Link
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="grid size-9 place-items-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/[0.06] hover:text-primary"
                >
                  <Mail className="size-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[27rem] lg:ms-auto lg:me-0"
          >
            <div
              aria-hidden
              className="absolute -inset-10 rounded-full bg-[radial-gradient(circle_at_50%_35%,var(--glow),transparent_65%)] blur-2xl"
            />
            <div
              aria-hidden
              className="absolute inset-x-8 top-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
            />

            <div className="absolute -top-4 end-5 z-20 hidden items-center gap-2 rounded-md border border-primary/25 bg-background/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-primary shadow-xl backdrop-blur md:flex">
              <span className="status-dot" />
              open_to_work
            </div>

            <div className="terminal-shell relative z-10">
              <div className="terminal-bar">
                <span className="flex items-center gap-1.5">
                  <span className="terminal-dot bg-red-400/70" />
                  <span className="terminal-dot bg-amber-300/70" />
                  <span className="terminal-dot bg-emerald-300/70" />
                </span>
                <span className="mx-auto font-mono text-[10px] tracking-[0.08em] text-muted-foreground">
                  taher@dev — ~/profile
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
                  <span className="size-1.5 rounded-full bg-primary" />
                  live
                </span>
              </div>

              <div className="scanlines">
                <div className="photo-scan relative aspect-square overflow-hidden border-b border-border/60">
                  <Image
                    src="/images/profile.jpg"
                    alt={dict.hero.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 430px"
                    className="object-cover object-center saturate-[0.85] transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                  <div aria-hidden className="tech-grid-sm absolute inset-0 opacity-20 mix-blend-overlay" />

                  <span className="pointer-events-none absolute start-3 top-3 size-4 border-s border-t border-primary/60" />
                  <span className="pointer-events-none absolute end-3 top-3 size-4 border-e border-t border-primary/60" />
                  <span className="pointer-events-none absolute bottom-3 start-3 size-4 border-b border-s border-primary/60" />
                  <span className="pointer-events-none absolute bottom-3 end-3 size-4 border-b border-e border-primary/60" />

                  <div className="absolute start-4 top-4 font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/60">
                    id // 0x7f
                  </div>

                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-primary">
                        image.capture
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-foreground/80">
                        {profile.location || "remote"}
                      </p>
                    </div>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground">
                      800 × 800
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-border/60 border-b border-border/60">
                  {metrics.map((metric) => (
                    <div key={metric.label} className="px-2 py-3 text-center">
                      <p className="font-mono text-lg font-semibold tracking-tight text-foreground">
                        <bdi dir="ltr">{metric.value}</bdi>
                      </p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase leading-tight tracking-[0.12em] text-muted-foreground">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 p-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                  <p>
                    <span className="text-primary">➜</span>{" "}
                    <span className="text-foreground/70">~</span>{" "}
                    <span className="text-muted-foreground">
                      cat <TypeLine text="focus.txt" />
                    </span>
                  </p>
                  <p className="ps-4 text-foreground/75">
                    backend_architecture · ai_systems · cloud_native
                  </p>
                  <p>
                    <span className="text-primary">➜</span>{" "}
                    <span className="text-foreground/70">~</span>{" "}
                    <span className="cursor-blink inline-block h-[0.9em] w-[0.55ch] translate-y-[0.1em] bg-primary" />
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -start-4 z-20 hidden items-center gap-2 rounded-md border border-border/80 bg-background/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground shadow-xl backdrop-blur md:flex">
              <span className="text-primary">[ ]</span> django / drf / fastapi
            </div>
          </motion.div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border/50 py-4 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground/80 md:text-[10px]">
          <span>[ 01 ] profile</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-px w-8 bg-border" />
            scroll to explore
            <span className="text-primary">↓</span>
          </span>
          <span>
            sana&apos;a / ye <span className="text-primary">·</span> gmt+3
          </span>
        </div>
      </div>
    </section>
  );
}
