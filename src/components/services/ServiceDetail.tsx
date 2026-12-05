"use client";

import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Locale } from "@/lib/constants";
import { type SiteProfileData } from "@/lib/profile";

interface ServiceDetailProps {
  service: {
    slug: string;
    icon: string | null;
    translation: {
      title: string;
      description: string;
      features: string | null;
    };
  };
  locale: Locale;
  dict: {
    services: {
      backToServices: string;
      features: string;
      getInTouch: string;
    };
  };
  profile: SiteProfileData;
}

export function ServiceDetail({ service, locale, dict, profile }: ServiceDetailProps) {
  const t = service.translation;
  const features = t.features ? t.features.split("\n").filter((f) => f.trim()) : [];

  return (
    <article className="max-w-3xl mx-auto">
      <Button
        variant="ghost"
        render={<Link href={`/${locale}/services`} />}
        className="mb-8 h-9 rounded-full font-mono text-[10px] uppercase tracking-[0.14em]"
      >
        <ArrowLeft className={`${locale === "ar" ? "rtl:rotate-180" : ""} h-3.5 w-3.5 me-2`} />
        {dict.services.backToServices}
      </Button>

      <header className="mb-8 border-b border-border/60 pb-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
          {"// service.module"}
        </p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">{t.title}</h1>
      </header>

      <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
        {t.description.split("\n").map((line, i) => {
          if (line.startsWith("## ")) {
            return <h2 key={i} className="text-2xl font-bold mt-8 mb-4">{line.slice(3)}</h2>;
          }
          if (line.startsWith("### ")) {
            return <h3 key={i} className="text-xl font-bold mt-6 mb-3">{line.slice(4)}</h3>;
          }
          if (line.startsWith("- ")) {
            return <li key={i} className="text-muted-foreground">{line.slice(2)}</li>;
          }
          if (line.startsWith("**") && line.endsWith("**")) {
            return <p key={i} className="font-bold">{line.slice(2, -2)}</p>;
          }
          if (line.trim() === "") return <br key={i} />;
          return <p key={i} className="text-muted-foreground leading-relaxed">{line}</p>;
        })}
      </div>

      {features.length > 0 && (
        <div className="tech-card mb-8 p-6 md:p-8">
          <h2 className="mb-5 flex items-center justify-between border-b border-border/60 pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
            {dict.services.features}
            <span className="text-primary/70">[ {features.length} ]</span>
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((feature, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-muted-foreground">
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-primary/30 text-primary">
                  <Check className="h-2.5 w-2.5" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8">
        <Button
          className="h-10 rounded-full px-5 font-mono text-[10px] uppercase tracking-[0.14em]"
          render={<a href={`https://wa.me/${profile.whatsapp?.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" />}
        >
          {dict.services.getInTouch}
        </Button>
      </div>
    </article>
  );
}
