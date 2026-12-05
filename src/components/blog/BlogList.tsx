"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Search, ChevronDown, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { type Locale } from "@/lib/constants";
import { formatBlogDate } from "@/lib/format-date";

interface BlogPost {
  id: string;
  slug: string;
  coverImage: string | null;
  readingTime: number;
  publishedAt: string | null;
  categories: { slug: string; name: string }[];
  tags: { slug: string; name: string }[];
  translations: {
    locale: string;
    title: string;
    excerpt: string;
    content: string;
  }[];
}

interface BlogListProps {
  posts: BlogPost[];
  locale: Locale;
  dict: {
    blog: {
      readMore: string;
      search: string;
      all: string;
      categories: string;
      tags: string;
      minRead: string;
      publishedOn: string;
    };
  };
}

export function BlogList({ posts, locale, dict }: BlogListProps) {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allCategories = useMemo(() => {
    const map = new Map<string, string>();
    posts.forEach((p) => p.categories.forEach((c) => map.set(c.slug, c.name)));
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const allTags = useMemo(() => {
    const map = new Map<string, string>();
    posts.forEach((p) => p.tags.forEach((t) => map.set(t.slug, t.name)));
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleTag = (slug: string) => {
    setSelectedTags((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const filtered = posts.filter((p) => {
    const t = p.translations.find((tr) => tr.locale === locale)
      || p.translations.find((tr) => tr.locale === "en")
      || p.translations[0];
    if (!t) return false;

    if (selectedCategories.length > 0 && !p.categories.some((c) => selectedCategories.includes(c.slug))) return false;
    if (selectedTags.length > 0 && !p.tags.some((tag) => selectedTags.includes(tag.slug))) return false;

    const q = search.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.excerpt.toLowerCase().includes(q) ||
      p.tags.some((tag) => tag.name.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 border-y border-border/60 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={dict.blog.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 rounded-full border-border/70 bg-card/60 ps-10 font-mono text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="me-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            [ {String(filtered.length).padStart(2, "0")} ]
          </span>

          {allCategories.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground" />
                }
              >
                {dict.blog.categories}
                {selectedCategories.length > 0 && ` (${selectedCategories.length})`}
                <ChevronDown className="h-3.5 w-3.5 opacity-50" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-44">
                <DropdownMenuCheckboxItem
                  checked={selectedCategories.length === 0}
                  onCheckedChange={() => setSelectedCategories([])}
                >
                  {dict.blog.all}
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                {allCategories.map((cat) => (
                  <DropdownMenuCheckboxItem
                    key={cat.slug}
                    checked={selectedCategories.includes(cat.slug)}
                    onCheckedChange={() => toggleCategory(cat.slug)}
                  >
                    {cat.name}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {allTags.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground" />
                }
              >
                {dict.blog.tags}
                {selectedTags.length > 0 && ` (${selectedTags.length})`}
                <ChevronDown className="h-3.5 w-3.5 opacity-50" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-44">
                <DropdownMenuCheckboxItem
                  checked={selectedTags.length === 0}
                  onCheckedChange={() => setSelectedTags([])}
                >
                  {dict.blog.all}
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                {allTags.map((tag) => (
                  <DropdownMenuCheckboxItem
                    key={tag.slug}
                    checked={selectedTags.includes(tag.slug)}
                    onCheckedChange={() => toggleTag(tag.slug)}
                  >
                    {tag.name}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/70 py-20 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          no_entries_found
        </div>
      ) : (
        <div>
          {filtered.map((post, index) => {
            const t = post.translations.find((tr) => tr.locale === locale)
              || post.translations.find((tr) => tr.locale === "en")
              || post.translations[0];

            if (!t) return null;

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="group border-t border-border/60 last:border-b"
              >
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="grid gap-4 py-7 md:grid-cols-[180px_1fr_auto] md:items-start md:gap-8 md:py-8"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground md:flex-col md:items-start md:gap-1.5">
                    <span className="text-primary">/ {String(index + 1).padStart(2, "0")}</span>
                    {post.publishedAt && (
                      <time dateTime={post.publishedAt}>
                        {formatBlogDate(post.publishedAt, locale)}
                      </time>
                    )}
                    <span>{post.readingTime} {dict.blog.minRead}</span>
                  </div>

                  <div className="max-w-2xl">
                    <h2 className="text-xl font-medium leading-snug transition-colors duration-300 group-hover:text-primary md:text-2xl">
                      {t.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {t.excerpt}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {post.categories.map((cat) => (
                        <span
                          key={cat.slug}
                          className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary"
                        >
                          {cat.name}
                        </span>
                      ))}
                      {post.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag.slug}
                          className="rounded-full border border-border/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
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
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
