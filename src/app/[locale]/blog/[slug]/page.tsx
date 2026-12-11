export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { prisma } from "@/lib/prisma";
import { type Locale, localeConfig } from "@/lib/constants";
import { getSiteProfile } from "@/lib/profile";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { BlogPostDetail } from "@/components/blog/BlogPostDetail";

function extractFaq(content: string) {
  const heading = content
    .match(/^## (.+)$/gm)
    ?.find((line) => /FAQ|الأسئلة الشائعة/i.test(line));
  if (!heading) return [];

  const start = content.indexOf(heading);
  const section = content.slice(start).replace(/^## .+\r?\n/, "");
  const lines = section.split(/\r?\n/);
  const faqs: { question: string; answer: string }[] = [];

  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^\*\*(.+?)\*\*\s*$/);
    if (!match) continue;

    const answerLines: string[] = [];
    let j = i + 1;
    while (j < lines.length && !/^\*\*.+\*\*\s*$/.test(lines[j])) {
      const line = lines[j].trim();
      if (line) answerLines.push(line);
      j++;
    }

    if (answerLines.length > 0) {
      faqs.push({ question: match[1].trim(), answer: answerLines.join(" ") });
    }
    i = j - 1;
  }

  return faqs;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const profile = await getSiteProfile();
  const baseUrl = profile.url;

  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: {
      translations: true,
      tags: true,
      categories: true,
      author: { select: { name: true } },
    },
  });

  if (!post) return {};

  const t = post.translations.find((tr) => tr.locale === locale) || post.translations[0];
  if (!t) return {};

  const url = `${baseUrl}/${locale}/blog/${slug}`;
  const description = (t.metaDescription || t.excerpt || t.content || "").slice(0, 160);
  const keywords = post.tags.map((tag) => tag.name);
  const imageUrl = post.coverImage
    ? (post.coverImage.startsWith("http") ? post.coverImage : `${baseUrl}${post.coverImage}`)
    : `${baseUrl}/api/og?title=${encodeURIComponent(t.title)}&subtitle=${encodeURIComponent(description.slice(0, 100))}&locale=${locale}`;

  return {
    title: { absolute: t.title },
    description,
    keywords,
    authors: [{ name: post.author?.name || profile.name, url: baseUrl }],
    alternates: {
      canonical: url,
      languages: {
        "en": `${baseUrl}/en/blog/${slug}`,
        "ar": `${baseUrl}/ar/blog/${slug}`,
        "x-default": `${baseUrl}/en/blog/${slug}`,
      },
    },
    openGraph: {
      title: t.title,
      description,
      url,
      siteName: profile.name,
      locale: localeConfig[locale].ogLocale,
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [post.author?.name || profile.name],
      section: post.categories[0]?.name,
      tags: keywords,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: t.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: profile.twitterHandle,
      creator: profile.twitterHandle,
      title: t.title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);
  const profile = await getSiteProfile();

  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: {
      translations: true,
      categories: true,
      tags: true,
      author: { select: { name: true } },
    },
  });

  if (!post) notFound();

  const translation = post.translations.find((t) => t.locale === locale)
    || post.translations.find((t) => t.locale === "en")
    || post.translations[0];

  if (!translation) notFound();

  const serializedPost = {
    ...post,
    createdAt: post.createdAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    publishedAt: post.publishedAt?.toISOString() ?? null,
    translation,
  };

  const baseUrl = profile.url;
  const articleImage = post.coverImage
    ? (post.coverImage.startsWith("http") ? post.coverImage : `${baseUrl}${post.coverImage}`)
    : `${baseUrl}/api/og?title=${encodeURIComponent(translation.title)}&subtitle=${encodeURIComponent((translation.metaDescription || translation.excerpt || translation.content).slice(0, 100))}&locale=${locale}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: translation.title,
    description: (translation.metaDescription || translation.excerpt || translation.content)?.substring(0, 300),
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    url: `${baseUrl}/${locale}/blog/${slug}`,
    mainEntityOfPage: `${baseUrl}/${locale}/blog/${slug}`,
    author: {
      "@type": "Person",
      name: post.author?.name || profile.name,
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: profile.name,
      url: baseUrl,
    },
    image: [articleImage],
    articleSection: post.categories.map((category) => category.name),
    keywords: post.tags.map((tag) => tag.name).join(", "),
    wordCount: translation.content.split(/\s+/).filter(Boolean).length,
    isAccessibleForFree: true,
    inLanguage: locale,
  };

  const faqs = extractFaq(translation.content);
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  } : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: `${baseUrl}/${locale}` },
      { "@type": "ListItem", position: 2, name: dict.blog.title, item: `${baseUrl}/${locale}/blog` },
      { "@type": "ListItem", position: 3, name: translation.title },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <Header locale={locale} dict={dict} />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <Breadcrumb
            items={[
              { label: dict.breadcrumbs.home, href: `/${locale}` },
              { label: dict.blog.title, href: `/${locale}/blog` },
              { label: translation.title },
            ]}
            locale={locale}
          />
          <BlogPostDetail post={serializedPost} locale={locale} dict={dict} />
        </div>
      </main>
      <Footer locale={locale} dict={dict} profile={profile} />
    </>
  );
}
