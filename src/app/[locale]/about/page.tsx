import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { type Locale } from "@/lib/constants";
import { getSiteProfile } from "@/lib/profile";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/shared/PageHeader";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Briefcase, GraduationCap, Award, Languages, HelpCircle, Workflow } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const profile = await getSiteProfile();
  const baseUrl = profile.url;

  const titles: Record<Locale, string> = {
    en: "About Taher Mahram — Software Engineer Profile",
    ar: "عن طاهر محرم — ملف مهندس البرمجيات",
  };

  const descriptions: Record<Locale, string> = {
    en: "Learn about Taher Mahram's experience, education, and skills as a software engineer specializing in backend systems, AI, and scalable architectures.",
    ar: "تعرّف على خبرات طاهر محرم وتعليماته ومهاراته كمهندس برمجيات متخصص في الأنظمة الخلفية والذكاء الاصطناعي والهندسة المعمارية القابلة للتوسع.",
  };

  return {
    title: titles[locale],
    description: descriptions[locale],
    alternates: {
      canonical: `${baseUrl}/${locale}/about`,
      languages: {
        "en": `${baseUrl}/en/about`,
        "ar": `${baseUrl}/ar/about`,
        "x-default": `${baseUrl}/en/about`,
      },
    },
    openGraph: {
      title: titles[locale],
      description: descriptions[locale],
      url: `${baseUrl}/${locale}/about`,
      type: "profile",
      images: [{ url: `${baseUrl}/api/og?title=${encodeURIComponent(titles[locale])}&subtitle=${encodeURIComponent(descriptions[locale])}&locale=${locale}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale],
      description: descriptions[locale],
      images: [`${baseUrl}/api/og?title=${encodeURIComponent(titles[locale])}&subtitle=${encodeURIComponent(descriptions[locale])}&locale=${locale}`],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const profile = await getSiteProfile();

  const experiences = profile.experiences;

  const baseUrl = profile.url;
  const descriptions: Record<Locale, string> = {
    en: "Learn about Taher Mahram's experience, education, and skills as a software engineer specializing in backend systems, AI, and scalable architectures.",
    ar: "تعرّف على خبرات طاهر محرم وتعليماته ومهاراته كمهندس برمجيات متخصص في الأنظمة الخلفية والذكاء الاصطناعي والهندسة المعمارية القابلة للتوسع.",
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: `${baseUrl}/${locale}` },
      { "@type": "ListItem", position: 2, name: dict.about.title },
    ],
  };

  const faqItems = dict.about.faq.items;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: dict.about.title,
    description: descriptions[locale],
    url: `${baseUrl}/${locale}/about`,
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.title,
      hasOccupation: profile.experiences.map((exp) => ({
        "@type": "Occupation",
        name: exp.role,
        occupationLocation: { "@type": "Organization", name: exp.company },
      })),
      knowsAbout: profile.skillCategories.flatMap((sc) => sc.skills),
      alumniOf: profile.educations.map((edu) => ({
        "@type": "CollegeOrUniversity",
        name: edu.institution,
        educationalCredentialAward: edu.degree,
      })),
    },
  };

  const howToSteps = dict.about.process.steps;
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: dict.about.process.title,
    description: dict.about.process.subtitle,
    step: howToSteps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.description,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <Header locale={locale} dict={dict} />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <Breadcrumb
            items={[
              { label: dict.breadcrumbs.home, href: `/${locale}` },
              { label: dict.about.title },
            ]}
            locale={locale}
          />
          <PageHeader title={dict.about.title} subtitle={dict.about.subtitle} />

          <div className="max-w-3xl mx-auto space-y-14">
            <AnimatedSection>
              <div className="tech-card p-6 md:p-8">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  <span className="text-primary">{"//"}</span> summary
                </p>
                <p className="text-base leading-relaxed text-foreground/90 md:text-lg">
                  {profile.aboutSummary || dict.about.summary}
                </p>
                <p className="mt-4 border-t border-border/60 pt-4 text-sm leading-relaxed text-muted-foreground">
                  {profile.aboutMission || dict.about.mission}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3">
                <h2 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <Briefcase className="h-4 w-4 text-primary" />
                  {dict.about.experience}
                </h2>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                  {experiences.length} entries
                </span>
              </div>

              <div className="relative space-y-5 ps-6 before:absolute before:inset-y-0 before:start-[3px] before:w-px before:bg-border/70">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative">
                    <div className="absolute -start-6 top-6 size-[7px] rounded-full border border-background bg-primary ring-4 ring-primary/10" />
                    <div className="tech-card p-6">
                      <div className="mb-3 flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold leading-snug">{exp.role}</h3>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
                            {exp.company}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-border/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                            <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-primary/70" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3">
                <h2 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <Workflow className="h-4 w-4 text-primary" />
                  {dict.about.process.title}
                </h2>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                  pipeline
                </span>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{dict.about.process.subtitle}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {howToSteps.map((step, index) => (
                  <div key={index} className="tech-card group relative p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                      0{index + 1} /
                    </span>
                    <h3 className="mt-3 text-base font-semibold">{step.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    <span
                      aria-hidden
                      className="absolute inset-x-5 bottom-0 h-px scale-x-0 bg-primary/50 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3">
                <h2 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  {dict.about.education}
                </h2>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                  degree
                </span>
              </div>
              <div className="space-y-4">
                {profile.educations.map((edu) => (
                  <div key={edu.id} className="tech-card p-6">
                    <h3 className="text-lg font-semibold leading-snug">{edu.degree}</h3>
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
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3">
                <h2 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <Award className="h-4 w-4 text-primary" />
                  {dict.about.certifications}
                </h2>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                  verified
                </span>
              </div>
              <div className="tech-card divide-y divide-border/60">
                {profile.certifications.map((cert) => (
                  <div key={cert.id} className="p-5">
                    <p className="text-sm font-medium">{cert.title}</p>
                    {cert.issuer && (
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                        {cert.issuer}
                        {cert.year ? ` · ${cert.year}` : ""}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3">
                <h2 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <Languages className="h-4 w-4 text-primary" />
                  {dict.resume.languages}
                </h2>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                  locale
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {profile.languages.map((lang) => (
                  <span
                    key={lang.id}
                    className="inline-flex items-center gap-3 rounded-full border border-border/70 bg-card px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground"
                  >
                    {lang.name}
                    <span className="h-3 w-px bg-border" />
                    <span className="text-primary">{lang.level}</span>
                  </span>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-3">
                <h2 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  {dict.about.faq.title}
                </h2>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                  faq
                </span>
              </div>
              <div className="space-y-3">
                {faqItems.map((item, i) => (
                  <details key={i} className="tech-card group p-5 open:border-primary/30">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium">
                      {item.question}
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-border/70 font-mono text-[10px] text-muted-foreground transition-transform group-open:rotate-45 group-open:border-primary/40 group-open:text-primary">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 border-t border-border/60 pt-4 text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </main>
      <Footer locale={locale} dict={dict} profile={profile} />
    </>
  );
}
