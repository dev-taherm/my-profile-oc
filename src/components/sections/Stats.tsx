"use client";

import { motion } from "framer-motion";
import { Briefcase, FolderOpen, Code, Award } from "lucide-react";
import { type SiteProfileData } from "@/lib/profile";

interface StatsProps {
  dict: {
    stats: {
      experience: string;
      projects: string;
      technologies: string;
      certifications: string;
    };
  };
  profile: SiteProfileData;
}

export function Stats({ dict, profile }: StatsProps) {
  const stats = [
    { key: "experience", value: profile.statsExperience || "3+", icon: Briefcase },
    { key: "projects", value: profile.statsProjects || "10+", icon: FolderOpen },
    { key: "technologies", value: profile.statsTech || "15+", icon: Code },
    { key: "certifications", value: profile.statsCerts || "3+", icon: Award },
  ];

  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-muted/20">
      <div aria-hidden className="dot-matrix absolute inset-0 opacity-40" />
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 gap-px bg-border/60 md:grid-cols-4">
          {stats.map((stat, index) => {
            const match = String(stat.value).match(/^([\d.,]+)(.*)$/);
            const number = match?.[1] ?? stat.value;
            const suffix = match?.[2] ?? "";
            const label = dict.stats[stat.key as keyof typeof dict.stats];

            return (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group relative flex flex-col justify-between gap-6 bg-background/60 px-5 py-8 md:px-8 md:py-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground/70">
                    / 0{index + 1}
                  </span>
                  <stat.icon className="size-4 text-muted-foreground/60 transition-colors duration-300 group-hover:text-primary" />
                </div>

                <div>
                  <div className="font-mono">
                    <bdi dir="ltr">
                      <span className="text-4xl font-semibold tracking-tighter text-foreground md:text-5xl">
                        {number}
                      </span>
                      <span className="text-xl font-medium text-primary md:text-2xl">
                        {suffix}
                      </span>
                    </bdi>
                  </div>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground md:text-[10px]">
                    {label}
                  </p>
                </div>

                <span
                  aria-hidden
                  className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-primary/70 via-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
