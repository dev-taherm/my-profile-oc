"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading, SectionLink } from "@/components/shared/SectionHeading";
import { type Locale } from "@/lib/constants";

interface Project {
  id: string;
  slug: string;
  projectImages: { url: string; order: number }[];
  featured: boolean;
  categories: { slug: string; name: string }[];
  tags: { slug: string; name: string }[];
  translations: {
    locale: string;
    title: string;
    description: string;
  }[];
}

interface FeaturedProjectsProps {
  projects: Project[];
  locale: Locale;
  dict: {
    home: {
      featuredProjects: { title: string; subtitle: string; viewAll: string };
    };
  };
}

export function FeaturedProjects({ projects, locale, dict }: FeaturedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-muted/20 py-16 md:py-24">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-40" />
      <div className="container relative mx-auto px-4 md:px-6">
        <SectionHeading
          index="04"
          label="selected work"
          title={dict.home.featuredProjects.title}
          subtitle={dict.home.featuredProjects.subtitle}
          action={
            <SectionLink href={`/${locale}/projects`}>
              {dict.home.featuredProjects.viewAll}
            </SectionLink>
          }
        />

        <div
          className={
            projects.length >= 3
              ? "grid gap-5 md:grid-cols-2 lg:grid-cols-3"
              : "grid gap-5 md:grid-cols-2"
          }
        >
          {projects.map((project, index) => {
            const t = project.translations.find((tr) => tr.locale === locale)
              || project.translations.find((tr) => tr.locale === "en")
              || project.translations[0];
            if (!t) return null;

            const cover = project.projectImages?.[0]?.url;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="tech-card group h-full overflow-hidden"
              >
                <Link
                  href={`/${locale}/projects/${project.slug}`}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border/60 bg-muted/40">
                    {cover ? (
                      <Image
                        src={cover}
                        alt={t.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="tech-grid-sm absolute inset-0 flex items-center justify-center">
                        <span className="font-mono text-6xl font-semibold text-foreground/[0.06]">
                          0{index + 1}
                        </span>
                        <span className="absolute bottom-4 start-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/60">
                          no_preview
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-70" />

                    <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded border border-border/60 bg-background/75 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
                          case_{String(index + 1).padStart(2, "0")}
                        </span>
                        {project.featured && (
                          <span className="rounded border border-primary/30 bg-primary/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                            featured
                          </span>
                        )}
                      </div>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border/70 bg-background/80 text-foreground backdrop-blur-sm transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    {project.categories.length > 0 && (
                      <div className="mb-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
                        {project.categories.map((cat, catIndex) => (
                          <span key={cat.slug}>
                            {cat.name}
                            {catIndex < project.categories.length - 1 && (
                              <span className="ms-2 text-primary/40">/</span>
                            )}
                          </span>
                        ))}
                      </div>
                    )}

                    <h3 className="text-xl font-semibold leading-snug transition-colors duration-300 group-hover:text-primary">
                      {t.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {t.description}
                    </p>

                    {project.tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 border-t border-border/60 pt-4 font-mono text-[10px] text-muted-foreground/80">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span key={tag.slug}>#{tag.name}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
