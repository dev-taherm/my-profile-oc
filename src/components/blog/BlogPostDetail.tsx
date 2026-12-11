"use client";

import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { ArrowLeft, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Locale } from "@/lib/constants";
import { formatBlogDate } from "@/lib/format-date";

interface BlogPostDetailProps {
  post: {
    slug: string;
    coverImage: string | null;
    readingTime: number;
    publishedAt: string | null;
    tags: { slug: string; name: string }[];
    translation: {
      locale: string;
      title: string;
      excerpt: string;
      content: string;
    };
  };
  locale: Locale;
  dict: {
    blog: {
      backToBlog: string;
      minRead: string;
      publishedOn: string;
      by: string;
    };
  };
}

export function BlogPostDetail({ post, locale, dict }: BlogPostDetailProps) {
  const t = post.translation;

  return (
    <article className="max-w-3xl mx-auto">
      <Button
        variant="ghost"
        render={<Link href={`/${locale}/blog`} />}
        className="mb-8 h-9 rounded-full font-mono text-[10px] uppercase tracking-[0.14em]"
      >
        <ArrowLeft className={`${locale === "ar" ? "rtl:rotate-180" : ""} h-3.5 w-3.5 me-2`} />
        {dict.blog.backToBlog}
      </Button>

      <header className="mb-8 border-b border-border/60 pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground mb-5">
          <Clock className="h-3.5 w-3.5 text-primary" />
          <span>{post.readingTime} {dict.blog.minRead}</span>
          {post.publishedAt && (
            <>
              <span className="text-primary/40">/</span>
              <span>
                {dict.blog.publishedOn}{" "}
                <time dateTime={post.publishedAt}>
                  {formatBlogDate(post.publishedAt, locale)}
                </time>
              </span>
            </>
          )}
        </div>
        <h1 className="text-3xl font-semibold leading-tight text-balance md:text-4xl lg:text-5xl">{t.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{t.excerpt}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {post.tags.map((tag) => (
            <span
              key={tag.slug}
              className="rounded-full border border-border/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
            >
              {tag.name}
            </span>
          ))}
        </div>
      </header>

      {post.coverImage && (
        <div className="relative mb-10 aspect-[1200/630] overflow-hidden rounded-xl border border-border/60 bg-muted">
          <Image
            src={post.coverImage}
            alt={t.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
      )}

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{t.content}</ReactMarkdown>
      </div>
    </article>
  );
}
