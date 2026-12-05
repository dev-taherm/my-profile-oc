import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { prisma } from "@/lib/prisma";
import { type Locale } from "@/lib/constants";
import { getSiteProfile } from "@/lib/profile";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ServiceDetail } from "@/components/services/ServiceDetail";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const profile = await getSiteProfile();
  const baseUrl = profile.url;

  const service = await prisma.service.findUnique({
    where: { slug },
    include: { translations: true },
  });

  if (!service) return {};

  const t = service.translations.find((tr) => tr.locale === locale) || service.translations[0];

  const url = `${baseUrl}/${locale}/services/${slug}`;

  return {
    title: t?.title,
    description: t?.shortDesc,
    alternates: {
      canonical: url,
      languages: {
        "en": `${baseUrl}/en/services/${slug}`,
        "ar": `${baseUrl}/ar/services/${slug}`,
        "x-default": `${baseUrl}/en/services/${slug}`,
      },
    },
    openGraph: {
      title: t?.title,
      description: t?.shortDesc,
      url,
      type: "website",
      images: [{ url: `${baseUrl}/api/og?title=${encodeURIComponent(t?.title || "")}&subtitle=${encodeURIComponent(t?.shortDesc || "")}&locale=${locale}`, width: 1200, height: 630, alt: t?.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: t?.title,
      description: t?.shortDesc,
      images: [`${baseUrl}/api/og?title=${encodeURIComponent(t?.title || "")}&subtitle=${encodeURIComponent(t?.shortDesc || "")}&locale=${locale}`],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const profile = await getSiteProfile();

  const service = await prisma.service.findUnique({
    where: { slug },
    include: { translations: true },
  });

  if (!service) notFound();

  const translation = service.translations.find((t) => t.locale === locale) || service.translations[0];

  if (!translation) notFound();

  const baseUrl = profile.url;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: translation.title,
    description: translation.description?.substring(0, 300),
    url: `${baseUrl}/${locale}/services/${slug}`,
    provider: {
      "@type": "Person",
      name: profile.name,
      url: baseUrl,
    },
    inLanguage: locale,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: `${baseUrl}/${locale}` },
      { "@type": "ListItem", position: 2, name: dict.services.title, item: `${baseUrl}/${locale}/services` },
      { "@type": "ListItem", position: 3, name: translation.title },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header locale={locale} dict={dict} />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <Breadcrumb
            items={[
              { label: dict.breadcrumbs.home, href: `/${locale}` },
              { label: dict.services.title, href: `/${locale}/services` },
              { label: translation.title },
            ]}
            locale={locale}
          />
          <ServiceDetail
            service={{
              slug: service.slug,
              icon: service.icon,
              translation: {
                title: translation.title,
                description: translation.description,
                features: translation.features,
              },
            }}
            locale={locale}
            dict={dict}
            profile={profile}
          />
        </div>
      </main>
      <Footer locale={locale} dict={dict} profile={profile} />
    </>
  );
}
