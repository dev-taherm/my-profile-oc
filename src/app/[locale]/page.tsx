export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { type Locale } from "@/lib/constants";
import { getSiteProfile } from "@/lib/profile";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { FeaturedTech } from "@/components/sections/FeaturedTech";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { LatestBlog } from "@/components/sections/LatestBlog";
import { CTA } from "@/components/sections/CTA";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const profile = await getSiteProfile();
  const baseUrl = profile.url;

  const titles: Record<Locale, string> = {
    en: `${dict.hero.name} — Backend & AI Software Engineer (LLM / RAG)`,
    ar: `${dict.hero.name} — مهندس برمجيات للأنظمة الخلفية والذكاء الاصطناعي (LLM / RAG)`,
  };

  const descriptions: Record<Locale, string> = {
    en: `${dict.hero.name} is a backend and AI engineer with 4+ years of experience building Django/DRF platforms and LLM-powered products. He has designed multi-tenant, RBAC-secured APIs and co-developed an Arabic legal-tech assistant for Saudi legal Q&A.`,
    ar: `${dict.hero.name} مهندس Backend وذكاء اصطناعي بخبرة تتجاوز 4 سنوات في بناء منصات Django/DRF ومنتجات LLM. صمم واجهات API متعددة المستأجرين ومؤمّنة بـ RBAC، وشارك في تطوير مساعد قانوني عربي للأسئلة القانونية السعودية.`,
  };

  return {
    title: titles[locale],
    description: descriptions[locale],
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        "en": `${baseUrl}/en`,
        "ar": `${baseUrl}/ar`,
        "x-default": `${baseUrl}/en`,
      },
    },
    openGraph: {
      title: titles[locale],
      description: descriptions[locale],
      url: `${baseUrl}/${locale}`,
      type: "website",
      images: [{ url: `${baseUrl}/api/og?title=${encodeURIComponent(dict.hero.name)}&subtitle=${encodeURIComponent(locale === "ar" ? "مهندس برمجيات للأنظمة الخلفية والذكاء الاصطناعي (LLM / RAG)" : "Backend & AI Software Engineer (LLM / RAG)")}&locale=${locale}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale],
      description: descriptions[locale],
      images: [`${baseUrl}/api/og?title=${encodeURIComponent(dict.hero.name)}&subtitle=${encodeURIComponent(locale === "ar" ? "مهندس برمجيات للأنظمة الخلفية والذكاء الاصطناعي (LLM / RAG)" : "Backend & AI Software Engineer (LLM / RAG)")}&locale=${locale}`],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const profile = await getSiteProfile();

  let services: React.ComponentProps<typeof FeaturedServices>["services"] = [];
  let projects: React.ComponentProps<typeof FeaturedProjects>["projects"] = [];
  let blogPosts: React.ComponentProps<typeof LatestBlog>["posts"] = [];

  try {
    const [dbServices, dbProjects, dbPosts] = await Promise.all([
      prisma.service.findMany({
        where: { status: "PUBLISHED" },
        include: { translations: true },
        orderBy: { order: "asc" },
        take: 3,
      }),
      prisma.project.findMany({
        where: { status: "PUBLISHED", featured: true },
        include: {
          translations: true,
          categories: true,
          tags: true,
          projectImages: { orderBy: { order: "asc" as const } },
        },
        orderBy: { order: "asc" },
        take: 3,
      }),
      prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        include: { translations: true },
        orderBy: { publishedAt: "desc" },
        take: 2,
      }),
    ]);

    services = dbServices.map((s) => ({
      id: s.id,
      slug: s.slug,
      icon: s.icon,
      translation: s.translations.find((t) => t.locale === locale) || s.translations[0],
    }));

    projects = dbProjects.map((p) => ({
      id: p.id,
      slug: p.slug,
      projectImages: p.projectImages.map((img) => ({ url: img.url, order: img.order })),
      featured: p.featured,
      categories: p.categories.map((c) => ({ slug: c.slug, name: c.name })),
      tags: p.tags.map((t) => ({ slug: t.slug, name: t.name })),
      translations: p.translations.map((t) => ({
        locale: t.locale,
        title: t.title,
        description: t.description,
      })),
    }));

    blogPosts = dbPosts.map((p) => ({
      id: p.id,
      slug: p.slug,
      coverImage: p.coverImage,
      readingTime: p.readingTime,
      publishedAt: p.publishedAt?.toISOString() ?? null,
      translations: p.translations.map((t) => ({
        locale: t.locale,
        title: t.title,
        excerpt: t.excerpt,
      })),
    }));
  } catch {
    // Database not available
  }

  return (
    <>
      <Header locale={locale} dict={dict} />
      <main className="flex-1">
        <Hero locale={locale} dict={dict} profile={profile} />
        <Stats dict={dict} profile={profile} />
        <FeaturedTech dict={dict} profile={profile} />
        <FeaturedServices services={services} locale={locale} dict={dict} />
        <FeaturedProjects projects={projects} locale={locale} dict={dict} />
        <LatestBlog posts={blogPosts} locale={locale} dict={dict} />
        <CTA locale={locale} dict={dict} profile={profile} />
      </main>
      <Footer locale={locale} dict={dict} profile={profile} />
    </>
  );
}
