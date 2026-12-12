"use client";

import { Input } from "@/components/ui/input";
import {
  type ArticleSummary,
  categories,
  type CategoryId,
  type FormatId,
  formats,
  type Tag,
} from "@/lib/blog-meta";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { ArticleCard } from "./article-card";

interface ArticlesBrowserProps {
  posts: ArticleSummary[];
}

const selectClass =
  "h-9 w-full appearance-none rounded-md border border-input bg-transparent pr-9 pl-3 text-sm text-zinc-200 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30 [&>option]:bg-zinc-900";

function Chevron() {
  return (
    <ChevronDown
      size={14}
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400"
    />
  );
}

function normalize(value: string): string {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function ArticlesBrowser({ posts }: ArticlesBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "">("");
  const [format, setFormat] = useState<FormatId | "">("");
  const [tag, setTag] = useState<Tag | "">("");

  const availableCategories = categories.filter((c) =>
    posts.some((p) => p.category === c.id),
  );
  const availableFormats = formats.filter((f) =>
    posts.some((p) => p.format === f.id),
  );
  const availableTags = [...new Set(posts.flatMap((p) => p.tags))].sort(
    (a, b) => a.localeCompare(b, "fr", { sensitivity: "base" }),
  );

  const isFiltering = query.trim() !== "" || category || format || tag;

  const q = normalize(query.trim());
  const results = posts.filter((p) => {
    if (category && p.category !== category) return false;
    if (format && p.format !== format) return false;
    if (tag && !p.tags.includes(tag)) return false;
    if (!q) return true;
    return normalize(
      `${p.title} ${p.description} ${p.tags.join(" ")}`,
    ).includes(q);
  });

  const featured = isFiltering ? [] : posts.filter((p) => p.featured);
  const rest = isFiltering ? results : posts.filter((p) => !p.featured);

  function reset() {
    setQuery("");
    setCategory("");
    setFormat("");
    setTag("");
  }

  return (
    <div>
      <div role="search" className="mb-4 grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-3">
          <label htmlFor="articles-search" className="sr-only">
            Rechercher un article
          </label>
          <Input
            id="articles-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un article…"
          />
        </div>
        <div className="relative">
          <label htmlFor="articles-category" className="sr-only">
            Catégorie
          </label>
          <select
            id="articles-category"
            className={selectClass}
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId | "")}
          >
            <option value="">Toutes les catégories</option>
            {availableCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
        <div className="relative">
          <label htmlFor="articles-format" className="sr-only">
            Format
          </label>
          <select
            id="articles-format"
            className={selectClass}
            value={format}
            onChange={(e) => setFormat(e.target.value as FormatId | "")}
          >
            <option value="">Tous les formats</option>
            {availableFormats.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
        <div className="relative">
          <label htmlFor="articles-tag" className="sr-only">
            Tag
          </label>
          <select
            id="articles-tag"
            className={selectClass}
            value={tag}
            onChange={(e) => setTag(e.target.value as Tag | "")}
          >
            <option value="">Tous les tags</option>
            {availableTags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between gap-4 text-xs text-zinc-400">
        <p aria-live="polite">
          {results.length} article{results.length > 1 ? "s" : ""}
          {isFiltering ? " correspondant à votre recherche" : ""}
        </p>
        {isFiltering ? (
          <button
            type="button"
            onClick={reset}
            className="underline underline-offset-4 transition-colors hover:text-zinc-300"
          >
            Réinitialiser les filtres
          </button>
        ) : null}
      </div>

      {featured.length > 0 && (
        <section aria-labelledby="articles-featured" className="mb-10">
          <h2
            id="articles-featured"
            className="mb-4 text-xs font-medium uppercase tracking-widest text-zinc-400"
          >
            À la une
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {featured.map((post, i) => (
              <ArticleCard key={post.slug} post={post} priority={i === 0} />
            ))}
          </div>
        </section>
      )}

      {rest.length > 0 ? (
        <section aria-labelledby="articles-all">
          {featured.length > 0 && (
            <h2
              id="articles-all"
              className="mb-4 text-xs font-medium uppercase tracking-widest text-zinc-400"
            >
              Tous les articles
            </h2>
          )}
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {rest.map((post, i) => (
              <ArticleCard
                key={post.slug}
                post={post}
                priority={featured.length === 0 && i === 0}
              />
            ))}
          </div>
        </section>
      ) : (
        <p className="rounded-xl border border-white/10 p-6 text-sm text-zinc-400">
          Aucun article ne correspond à ces critères.
        </p>
      )}
    </div>
  );
}
