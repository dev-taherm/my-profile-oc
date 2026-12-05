"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading, SectionLink } from "@/components/shared/SectionHeading";
import { formatBlogDate } from "@/lib/format-date";
import { type Locale } from "@/lib/constants";

interface BlogPost {
  id: string;
  slug: string;
  coverImage: string | null;
  readingTime: number;
  publishedAt: string | null;
  translations: {
    locale: string;
    title: string;
    excerpt: string;
  }[];
}

interface LatestBlogProps {
  posts: BlogPost[];
  locale: Locale;
  dict: {
    home: {
      latestBlog: { title: string; subtitle: string; viewAll: string };
    };
    blog: { minRead: string };
  };
}

export function LatestBlog({ posts, locale, dict }: LatestBlogProps) {
  if (posts.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          index="05"
          label="journal"
          title={dict.home.latestBlog.title}
          subtitle={dict.home.latestBlog.subtitle}
          action={
            <SectionLink href={`/${locale}/blog`}>
              {dict.home.latestBlog.viewAll}
            </SectionLink>
          }
        />

        <div>
          {posts.map((post, index) => {
            const t = post.translations.find((tr) => tr.locale === locale)
              || post.translations.find((tr) => tr.locale === "en")
              || post.translations[0];
            if (!t) return null;

            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group border-t border-border/60 last:border-b"
              >
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="grid gap-4 py-7 transition-colors md:grid-cols-[150px_1fr_auto] md:items-start md:gap-8 md:py-8"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground md:flex-col md:items-start md:gap-1.5">
                    <span className="text-primary">/ 0{index + 1}</span>
                    {post.publishedAt && (
                      <time dateTime={post.publishedAt}>
                        {formatBlogDate(post.publishedAt, locale)}
                      </time>
                    )}
                    <span>
                      {post.readingTime} {dict.blog.minRead}
                    </span>
                  </div>

                  <div className="max-w-2xl">
                    <h3 className="text-xl font-medium leading-snug transition-colors duration-300 group-hover:text-primary md:text-2xl">
                      {t.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {t.excerpt}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/70 transition-colors group-hover:text-primary">
                      read_entry
                      <span className="h-px w-6 bg-border transition-all duration-300 group-hover:w-10 group-hover:bg-primary/60" />
                    </span>
                  </div>

                  <div className="flex items-start gap-4">
                    {post.coverImage && (
                      <div className="relative hidden h-20 w-32 overflow-hidden rounded-md border border-border/60 sm:block">
                        <Image
                          src={post.coverImage}
                          alt={t.title}
                          fill
                          sizes="128px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border/70 text-muted-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
