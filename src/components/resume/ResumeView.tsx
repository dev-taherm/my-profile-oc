"use client";

import { useEffect, useState } from "react";
import { Download, Briefcase, GraduationCap, Award, Languages, Code, Brain, Cloud, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type SiteProfileData } from "@/lib/profile";

interface ResumeViewProps {
  dict: {
    resume: {
      downloadPdf: string;
      summary: string;
      skills: string;
      experience: string;
      education: string;
      certifications: string;
      languages: string;
    };
  };
  profile: SiteProfileData;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  Brain,
  Cloud,
  Palette,
};

function SectionHeader({
  icon: Icon,
  title,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  index: string;
}) {
  return (
    <div className="mb-5 flex items-center justify-between border-b border-border/60 pb-3">
      <h2 className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground">
        <Icon className="size-4 text-primary" />
        {title}
      </h2>
      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/50">
        / {index}
      </span>
    </div>
  );
}

export function ResumeView({ dict, profile }: ResumeViewProps) {
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/resume")
      .then((r) => r.json())
      .then((data) => {
        if (data?.resumeUrl) setResumeUrl(data.resumeUrl);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-primary">{"//"}</span> candidate.profile · updated 2026
        </p>
        {resumeUrl && (
          <Button
            render={<a href={resumeUrl} download />}
            className="h-9 rounded-full px-4 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            <Download className="me-2 h-3.5 w-3.5" />
            {dict.resume.downloadPdf}
          </Button>
        )}
      </div>

      <div className="tech-card p-6 md:p-8">
        <SectionHeader icon={Code} title={dict.resume.summary} index="01" />
        <p className="text-sm leading-relaxed text-muted-foreground">
          {profile.resumeSummary || profile.description}
        </p>
      </div>

      <div className="tech-card p-6 md:p-8">
        <SectionHeader icon={Code} title={dict.resume.skills} index="02" />
        <div className="grid sm:grid-cols-2 gap-5">
          {profile.skillCategories.map((cat) => {
            const IconComponent = iconMap[cat.icon || "Code"] || Code;
            return (
              <div key={cat.id}>
                <div className="mb-2.5 flex items-center gap-2">
                  <IconComponent className="h-3.5 w-3.5 text-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground">
                    {cat.title}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="tech-card p-6 md:p-8">
        <SectionHeader icon={Briefcase} title={dict.resume.experience} index="03" />
        <div className="space-y-8">
          {profile.experiences.map((exp, index) => (
            <div key={exp.id} className={index > 0 ? "border-t border-border/60 pt-8" : ""}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold text-lg leading-snug">{exp.role}</h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
                    {exp.company}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-border/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-primary/70" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="tech-card p-6 md:p-8">
        <SectionHeader icon={GraduationCap} title={dict.resume.education} index="04" />
        {profile.educations.map((edu) => (
          <div key={edu.id}>
            <h3 className="font-semibold text-lg leading-snug">{edu.degree}</h3>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
              {edu.institution}
            </p>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
              {edu.location ? `${edu.location} · ` : ""}
              {edu.period}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="tech-card p-6 md:p-8">
          <SectionHeader icon={Award} title={dict.resume.certifications} index="05" />
          <ul className="space-y-3">
            {profile.certifications.map((cert) => (
              <li key={cert.id} className="flex gap-2.5 text-sm text-muted-foreground">
                <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-primary/70" />
                <span>
                  {cert.title}
                  {cert.issuer && (
                    <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground/60">
                      {cert.issuer}
                      {cert.year ? ` · ${cert.year}` : ""}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="tech-card p-6 md:p-8">
          <SectionHeader icon={Languages} title={dict.resume.languages} index="06" />
          <div className="space-y-3">
            {profile.languages.map((lang) => (
              <div key={lang.id} className="flex items-center justify-between border-b border-border/40 pb-3 text-sm last:border-0 last:pb-0">
                <span>{lang.name}</span>
                <span className="rounded-full border border-border/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
