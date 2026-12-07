"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Search, ChevronDown, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/shared/Icons";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { type Locale } from "@/lib/constants";

interface Project {
  id: string;
  slug: string;
  projectImages: { url: string; order: number }[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  categories: { slug: string; name: string }[];
  tags: { slug: string; name: string }[];
  translations: {
    locale: string;
    title: string;
    description: string;
    content: string | null;
  }[];
}

interface ProjectsListProps {
  projects: Project[];
  locale: Locale;
  dict: {
    projects: {
      featured: string;
      viewProject: string;
      viewLive: string;
      viewGithub: string;
      search: string;
      all: string;
      categories: string;
      tags: string;
    };
  };
}

export function ProjectsList({ projects, locale, dict }: ProjectsListProps) {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allCategories = useMemo(() => {
    const map = new Map<string, string>();
    projects.forEach((p) => p.categories.forEach((c) => map.set(c.slug, c.name)));
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [projects]);

  const allTags = useMemo(() => {
    const map = new Map<string, string>();
    projects.forEach((p) => p.tags.forEach((t) => map.set(t.slug, t.name)));
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [projects]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleTag = (slug: string) => {
    setSelectedTags((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const filtered = projects.filter((p) => {
    const t = p.translations.find((tr) => tr.locale === locale)
      || p.translations.find((tr) => tr.locale === "en")
      || p.translations[0];
    if (!t) return false;

    if (selectedCategories.length > 0 && !p.categories.some((c) => selectedCategories.includes(c.slug))) return false;
    if (selectedTags.length > 0 && !p.tags.some((tag) => selectedTags.includes(tag.slug))) return false;

    const q = search.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      p.tags.some((tag) => tag.name.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 border-y border-border/60 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={dict.projects.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 rounded-full border-border/70 bg-card/60 ps-10 font-mono text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="me-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            [ {String(filtered.length).padStart(2, "0")} ]
          </span>

          {allCategories.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground" />
                }
              >
                {dict.projects.categories}
                {selectedCategories.length > 0 && ` (${selectedCategories.length})`}
                <ChevronDown className="h-3.5 w-3.5 opacity-50" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-44">
                <DropdownMenuCheckboxItem
                  checked={selectedCategories.length === 0}
                  onCheckedChange={() => setSelectedCategories([])}
                >
                  {dict.projects.all}
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                {allCategories.map((cat) => (
                  <DropdownMenuCheckboxItem
                    key={cat.slug}
                    checked={selectedCategories.includes(cat.slug)}
                    onCheckedChange={() => toggleCategory(cat.slug)}
                  >
                    {cat.name}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {allTags.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground" />
                }
              >
                {dict.projects.tags}
                {selectedTags.length > 0 && ` (${selectedTags.length})`}
                <ChevronDown className="h-3.5 w-3.5 opacity-50" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-44">
                <DropdownMenuCheckboxItem
                  checked={selectedTags.length === 0}
                  onCheckedChange={() => setSelectedTags([])}
                >
                  {dict.projects.all}
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                {allTags.map((tag) => (
                  <DropdownMenuCheckboxItem
                    key={tag.slug}
                    checked={selectedTags.includes(tag.slug)}
                    onCheckedChange={() => toggleTag(tag.slug)}
                  >
                    {tag.name}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/70 py-20 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          no_projects_found
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((project, index) => {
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
                transition={{ duration: 0.5, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="tech-card group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border/60 bg-muted/40">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={t.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="tech-grid-sm absolute inset-0 flex items-center justify-center">
                      <span className="font-mono text-6xl font-semibold text-foreground/[0.06]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-70" />

                  <div className="absolute inset-x-4 top-4 flex items-start justify-between">
                    <span className="rounded border border-border/60 bg-background/75 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
                      project_{String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.featured && (
                        <span className="rounded border border-primary/30 bg-primary/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                          {dict.projects.featured}
                        </span>
                      )}
                      <Link
                        href={`/${locale}/projects/${project.slug}`}
                        aria-label={dict.projects.viewProject}
                        className="grid size-8 place-items-center rounded-full border border-border/70 bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {project.categories.length > 0 && (
                    <div className="mb-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
                      {project.categories.map((cat) => (
                        <span key={cat.slug}>{cat.name}</span>
                      ))}
                    </div>
                  )}

                  <h2 className="text-xl font-semibold leading-snug transition-colors duration-300 group-hover:text-primary">
                    <Link href={`/${locale}/projects/${project.slug}`}>{t.title}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {t.description}
                  </p>

                  {project.tags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag.slug}
                          className="rounded-full border border-border/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {dict.projects.viewLive}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {dict.projects.viewGithub}
                        <GithubIcon className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
