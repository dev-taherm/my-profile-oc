"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { type SiteProfileData } from "@/lib/profile";

interface FeaturedTechProps {
  dict: {
    featuredTech: {
      title: string;
      subtitle: string;
    };
  };
  profile: SiteProfileData;
}

const techColors: Record<string, string> = {
  Python: "#3776AB",
  Django: "#44B78B",
  FastAPI: "#009688",
  PostgreSQL: "#4169E1",
  Docker: "#2496ED",
  AWS: "#FF9900",
  React: "#61DAFB",
  "Next.js": "#8b8b8b",
  LangChain: "#1C3C3C",
  TypeScript: "#3178C6",
  Tailwind: "#06B6D4",
  Git: "#F05032",
  Redis: "#DC382D",
  Celery: "#37814A",
  OpenAI: "#74AA9C",
  Chroma: "#FF6B35",
  FAISS: "#0467DF",
  Firebase: "#FFCA28",
  MySQL: "#4479A1",
  Python3: "#3776AB",
};

export function FeaturedTech({ dict, profile }: FeaturedTechProps) {
  const seen = new Set<string>();
  const technologies = profile.skillCategories
    .flatMap((cat) => cat.skills)
    .filter((skill) => {
      if (seen.has(skill)) return false;
      seen.add(skill);
      return true;
    })
    .map((name) => ({
      name,
      color: techColors[name] || "var(--primary)",
    }));

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="container relative mx-auto px-4 md:px-6">
        <SectionHeading
          index="02"
          label="stack"
          title={dict.featuredTech.title}
          subtitle={dict.featuredTech.subtitle}
        />
      </div>

      <div className="marquee-mask relative overflow-hidden border-y border-border/60 bg-muted/20 py-5">
        <div className="marquee items-center gap-8">
          {[...technologies, ...technologies].map((tech, index) => (
            <span
              key={`${tech.name}-${index}`}
              aria-hidden={index >= technologies.length}
              className="flex shrink-0 items-center gap-8"
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: tech.color }}
                />
                <span className="font-mono text-sm uppercase tracking-[0.12em] text-foreground/80 md:text-base">
                  {tech.name}
                </span>
              </span>
              <span className="font-mono text-xs text-primary/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border/60 bg-border/40 sm:grid-cols-2 lg:grid-cols-4">
          {profile.skillCategories.map((cat, index) => (
            <div
              key={cat.id}
              className="group relative bg-card p-5 transition-colors duration-300 hover:bg-muted/40"
            >
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em]">
                <span className="text-primary">/ 0{index + 1}</span>
                <span className="text-muted-foreground/60">
                  {cat.skills.length} modules
                </span>
              </div>
              <h3 className="mt-5 text-sm font-semibold text-foreground">{cat.title}</h3>
              <p className="mt-2 font-mono text-[10px] leading-relaxed text-muted-foreground">
                {cat.skills.slice(0, 6).join(" / ")}
              </p>
              <span
                aria-hidden
                className="absolute inset-x-5 bottom-0 h-px scale-x-0 bg-primary/50 transition-transform duration-300 group-hover:scale-x-100"
                style={{ transformOrigin: "left" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
