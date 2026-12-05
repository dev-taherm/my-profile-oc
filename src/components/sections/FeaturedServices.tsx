"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code, Brain, Layers, Cloud, Search, Server, Database, Shield,
  Globe, Smartphone, Cpu, BarChart3, ArrowUpRight,
} from "lucide-react";
import { SectionHeading, SectionLink } from "@/components/shared/SectionHeading";
import { type Locale } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code, Brain, Layers, Cloud, Search, Server, Database, Shield,
  Globe, Smartphone, Cpu, BarChart3,
};

interface ServiceItem {
  id: string;
  slug: string;
  icon: string | null;
  translation: {
    title: string;
    shortDesc: string;
  };
}

interface FeaturedServicesProps {
  services: ServiceItem[];
  locale: Locale;
  dict: {
    home: {
      featuredServices: { title: string; subtitle: string; viewAll: string };
    };
    services: { viewService: string };
  };
}

export function FeaturedServices({ services, locale, dict }: FeaturedServicesProps) {
  if (services.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          index="03"
          label="services"
          title={dict.home.featuredServices.title}
          subtitle={dict.home.featuredServices.subtitle}
          action={
            <SectionLink href={`/${locale}/services`}>
              {dict.home.featuredServices.viewAll}
            </SectionLink>
          }
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => {
            const IconComponent = service.icon ? iconMap[service.icon] : Layers;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <Link
                  href={`/${locale}/services/${service.slug}`}
                  className="tech-card group flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="grid size-11 place-items-center rounded-lg border border-primary/20 bg-primary/[0.06] text-primary transition-colors duration-300 group-hover:bg-primary/[0.1]">
                      {IconComponent && <IconComponent className="size-5" />}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
                      / 0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold transition-colors duration-300 group-hover:text-primary">
                    {service.translation.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.translation.shortDesc}
                  </p>

                  <span className="mt-8 flex items-center justify-between border-t border-border/60 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                    {dict.services.viewService}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
