import type {
  ArticleSummary,
  CategoryId,
  FormatId,
  PostSeries,
  Tag,
} from "./blog-meta";

import beauSite from "../../content/posts/beau-site-web-seo-google";
import prixSite from "../../content/posts/combien-coute-un-site-web";
import ossProjets from "../../content/posts/construire-moins-de-projets-vraiment-utiles";
import liflow from "../../content/posts/creer-application-saas-retour-experience-liflow";
import copilote from "../../content/posts/ia-copilote-developpement-neuf-mois-plus-tard";
import aiDev from "../../content/posts/ia-developpement-web-workflow-coder-sans-perdre-controle";
import infralens from "../../content/posts/infralens-outil-open-source-analyse-performance-web";
import liflowRefonte from "../../content/posts/liflow-refonte-souvenirs-familiaux";
import rebuilding from "../../content/posts/nextjs-16-recommencer-application-saas-zero";
import publierAndroid from "../../content/posts/publier-application-android-expo-google-play";
import ssrf from "../../content/posts/securiser-analyseur-url-contre-ssrf";
import separerMoteur from "../../content/posts/separer-moteur-jeu-interface";

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle?: string; // meta title when the H1 is too long for search results
  description: string;
  date: string; // ISO 8601, original publication date — never changes
  updatedAt?: string; // ISO 8601, substantial revisions only
  category: CategoryId;
  format: FormatId;
  tags: Tag[];
  featured?: boolean;
  relatedArticles?: string[]; // slugs, max 3
  series?: PostSeries;
  coverImage?: string;
  readingTime: number; // minutes, computed automatically
  content: string; // HTML
}

// Post files omit readingTime — it's computed here
export type PostData = Omit<BlogPost, "readingTime">;

export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

function computeReadingTime(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ");
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

// Pour ajouter un article : créer content/posts/[slug].ts et l'importer ici
const rawPosts: PostData[] = [
  publierAndroid,
  separerMoteur,
  copilote,
  ossProjets,
  ssrf,
  liflowRefonte,
  prixSite,
  beauSite,
  infralens,
  aiDev,
  rebuilding,
  liflow,
];

export const posts: BlogPost[] = [...rawPosts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((p) => ({
    ...p,
    readingTime: computeReadingTime(p.content),
  }));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getLastModified(post: BlogPost): string {
  return post.updatedAt ?? post.date;
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return (post.relatedArticles ?? [])
    .map(getPost)
    .filter((p): p is BlogPost => p !== undefined)
    .slice(0, 3);
}

export function getSeriesPosts(post: BlogPost): BlogPost[] {
  const series = post.series;
  if (!series) return [];
  return posts
    .filter((p) => p.series?.id === series.id)
    .sort((a, b) => (a.series?.order ?? 0) - (b.series?.order ?? 0));
}

export function toSummary(post: BlogPost): ArticleSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    updatedAt: post.updatedAt,
    category: post.category,
    format: post.format,
    tags: post.tags,
    featured: post.featured ?? false,
    coverImage: post.coverImage,
    readingTime: post.readingTime,
  };
}

function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Adds anchor ids to h2/h3 and returns the matching table of contents
export function withHeadingIds(html: string): {
  html: string;
  toc: TocEntry[];
} {
  const toc: TocEntry[] = [];
  const used = new Set<string>();
  const out = html.replace(
    /<h([23])>([\s\S]*?)<\/h\1>/g,
    (_match, level: string, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, "").trim();
      const base = slugifyHeading(text) || "section";
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      toc.push({ id, text, level: Number(level) as 2 | 3 });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    },
  );
  return { html: out, toc };
}
