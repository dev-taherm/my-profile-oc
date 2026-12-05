"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { ArrowLeft, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { GithubIcon } from "@/components/shared/Icons";
import { Button } from "@/components/ui/button";
import { type Locale } from "@/lib/constants";

interface ProjectDetailProps {
  project: {
    slug: string;
    githubUrl: string | null;
    liveUrl: string | null;
    featured: boolean;
    categories: { slug: string; name: string }[];
    tags: { slug: string; name: string }[];
    projectImages: { url: string; order: number }[];
    translation: {
      locale: string;
      title: string;
      description: string;
      content: string | null;
    };
  };
  locale: Locale;
  dict: {
    projects: {
      backToProjects: string;
      viewLive: string;
      viewGithub: string;
    };
  };
}

export function ProjectDetail({ project, locale, dict }: ProjectDetailProps) {
  const t = project.translation;
  const sortedImages = [...(project.projectImages || [])].sort((a, b) => a.order - b.order);
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div className="max-w-3xl mx-auto">
      <Button
        variant="ghost"
        render={<Link href={`/${locale}/projects`} />}
        className="mb-8 h-9 rounded-full font-mono text-[10px] uppercase tracking-[0.14em]"
      >
        <ArrowLeft className={`${locale === "ar" ? "rtl:rotate-180" : ""} h-3.5 w-3.5 me-2`} />
        {dict.projects.backToProjects}
      </Button>

      {sortedImages.length > 0 && (
        <div className="mb-8">
          <div className="corner-frame relative overflow-hidden rounded-2xl border border-border/60">
            <div className="relative w-full aspect-video overflow-hidden">
              <Image
                src={sortedImages[currentImage].url}
                alt={t.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>
            {sortedImages.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((prev) => (prev === 0 ? sortedImages.length - 1 : prev - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border/60 bg-background/80 p-2 backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setCurrentImage((prev) => (prev === sortedImages.length - 1 ? 0 : prev + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border/60 bg-background/80 p-2 backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          {sortedImages.length > 1 && (
            <div className="flex gap-2 mt-3 justify-center">
              {sortedImages.map((img, i) => (
                <button
                  key={img.url}
                  onClick={() => setCurrentImage(i)}
                  className={`rounded-md overflow-hidden border-2 transition-colors ${i === currentImage ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <img src={img.url} alt={t.title} className="h-14 w-20 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
            project.detail
          </span>
          {project.featured && (
            <span className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
              featured
            </span>
          )}
        </div>
        <h1 className="text-3xl font-semibold leading-tight md:text-4xl">{t.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{t.description}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags.map((tag) => (
          <span
            key={tag.slug}
            className="rounded-full border border-border/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
          >
            {tag.name}
          </span>
        ))}
      </div>

      <div className="flex gap-3 mb-10">
        {project.liveUrl && (
          <Button
            className="h-9 rounded-full px-4 font-mono text-[10px] uppercase tracking-[0.14em]"
            render={
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" />
            }
          >
            {dict.projects.viewLive}
            <ExternalLink className="ms-2 h-3.5 w-3.5" />
          </Button>
        )}
        {project.githubUrl && (
          <Button
            variant="outline"
            className="h-9 rounded-full px-4 font-mono text-[10px] uppercase tracking-[0.14em]"
            render={
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" />
            }
          >
            {dict.projects.viewGithub}
            <GithubIcon className="ms-2 h-3.5 w-3.5" />
          </Button>
        )}
      </div>

      {t.content && (
        <div className="border-t border-border/60 pt-8">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
              {t.content}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
