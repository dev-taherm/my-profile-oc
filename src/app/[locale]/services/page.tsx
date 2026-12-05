export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { prisma } from "@/lib/prisma";
import { type Locale } from "@/lib/constants";
import { getSiteProfile } from "@/lib/profile";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/shared/PageHeader";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ServicesList } from "@/components/services/ServicesList";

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
    en: "Services — Software Engineering by Taher Mahram",
    ar: "الخدمات — هندسة البرمجيات بواسطة طاهر محرم",
  };

  const descriptions: Record<Locale, string> = {
    en: "Software engineering services by Taher Mahram — backend development, AI integration, API design, database architecture, and system automation.",
    ar: "خدمات هندسة البرمجيات بواسطة طاهر محرم — تطوير الأنظمة الخلفية ودمج الذكاء الاصطناعي وتصميم واجهات البرمجة وهندسة قواعد البيانات وأتمتة الأنظمة.",
  };

  return {
    title: titles[locale],
    description: descriptions[locale],
    alternates: {
      canonical: `${baseUrl}/${locale}/services`,
      languages: {
        "en": `${baseUrl}/en/services`,
        "ar": `${baseUrl}/ar/services`,
        "x-default": `${baseUrl}/en/services`,
      },
    },
    openGraph: {
      title: titles[locale],
      description: descriptions[locale],
      url: `${baseUrl}/${locale}/services`,
      type: "website",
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

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const profile = await getSiteProfile();

  let services: React.ComponentProps<typeof ServicesList>["services"] = [];
  try {
    const dbServices = await prisma.service.findMany({
      where: { status: "PUBLISHED" },
      include: { translations: true },
      orderBy: { order: "asc" },
    });

    services = dbServices.map((s) => ({
      id: s.id,
      slug: s.slug,
      icon: s.icon,
      translation: s.translations.find((t) => t.locale === locale) || s.translations[0],
    }));
  } catch {
    // Database not available
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: `${profile.url}/${locale}` },
          { "@type": "ListItem", position: 2, name: dict.services.title },
        ],
      }) }} />
      <Header locale={locale} dict={dict} />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <Breadcrumb
            items={[
              { label: dict.breadcrumbs.home, href: `/${locale}` },
              { label: dict.services.title },
            ]}
            locale={locale}
          />
          <PageHeader title={dict.services.title} subtitle={dict.services.subtitle} />
          <ServicesList services={services} locale={locale} dict={dict} />
        </div>
      </main>
      <Footer locale={locale} dict={dict} profile={profile} />
    </>
  );
}
