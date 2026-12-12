import { GitHubIcon } from "@/components/github-icon";
import {
  getPost,
  getRelatedPosts,
  getSeriesPosts,
  posts,
  withHeadingIds,
} from "@/lib/blog";
import { formatDate, getCategoryLabel, getFormatLabel } from "@/lib/blog-meta";
import { brand } from "@/lib/brand";
import { buildArticleSchema, buildBreadcrumbSchema } from "@/lib/json-ld";
import { openSourceProjects } from "@/lib/open-source";
import { getFeaturedProjects } from "@/lib/projects";
import { ArrowLeft, Clock, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const title = post.seoTitle ?? `${post.title} — Randy Code`;
  const images = post.coverImage
    ? [{ url: post.coverImage, width: 1672, height: 941, alt: post.title }]
    : undefined;
  return {
    title,
    description: post.description,
    alternates: { canonical: `/articles/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description: post.description,
      url: `/articles/${post.slug}`,
      siteName: "Randy Code",
      locale: "fr_FR",
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      authors: ["Randy Rimbault"],
      section: getCategoryLabel(post.category),
      tags: post.tags,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const featuredProjects = getFeaturedProjects();
  const related = getRelatedPosts(post);
  const series = getSeriesPosts(post);
  const { html, toc } =
    post.format === "guide"
      ? withHeadingIds(post.content)
      : { html: post.content, toc: [] };

  return (
    <main className="flex-1 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildArticleSchema(post)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbSchema(post)),
        }}
      />
      {/* Hero image + overlay */}
      <div className="relative h-72 w-full overflow-hidden md:h-96">
        {/* Grid pattern background */}
        <div
          className="absolute inset-0"
          style={{
            background: brand.colors.background,
            backgroundImage:
              "linear-gradient(rgba(100, 160, 220, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 160, 220, 0.035) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {post.coverImage && (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover opacity-40"
            priority
          />
        )}

        {/* Gradient overlay + title */}
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 via-black/30 to-transparent px-6 pb-8">
          <div className="mx-auto w-full max-w-3xl">
            <p
              className="mb-2 text-[11px] font-medium uppercase tracking-widest"
              style={{ color: brand.colors.blue[400] }}
            >
              {getCategoryLabel(post.category)} · {getFormatLabel(post.format)}
            </p>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: `${brand.colors.blue[400]}18`,
                    color: brand.colors.blue[400],
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-2xl font-bold leading-tight text-white drop-shadow-lg md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-2 text-sm text-zinc-400 drop-shadow">
              Publié le {formatDate(post.date)}
              {post.updatedAt &&
                ` · Mis à jour le ${formatDate(post.updatedAt)}`}{" "}
              ·{" "}
              <span className="inline-flex items-center gap-1">
                <Clock size={11} />
                {post.readingTime} min de lecture
              </span>{" "}
              · par Randy Rimbault
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 pt-10">
        {/* Breadcrumbs */}
        <nav
          aria-label="Fil d'Ariane"
          className="mb-4 flex items-center gap-1.5 text-xs text-zinc-400"
        >
          <Link href="/" className="hover:text-zinc-300">
            Accueil
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/articles" className="hover:text-zinc-300">
            Articles
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-zinc-400">
            {post.title}
          </span>
        </nav>

        {/* Back nav */}
        <Link
          href="/articles"
          className="mb-8 inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-300"
        >
          <ArrowLeft size={12} />
          Tous les articles
        </Link>

        {series.length > 1 && (
          <nav
            aria-label="Dans la même série"
            className="mb-8 rounded-xl border p-5"
            style={{
              borderColor: `${brand.colors.blue[400]}30`,
              background: brand.colors.surface[2],
            }}
          >
            <p className="mb-3 text-sm font-semibold text-white">
              Dans la même série
            </p>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-300">
              {series.map((p) => (
                <li key={p.slug}>
                  {p.slug === post.slug ? (
                    <span aria-current="page" className="text-white">
                      {p.title}
                    </span>
                  ) : (
                    <Link
                      href={`/articles/${p.slug}`}
                      className="hover:text-white"
                    >
                      {p.title}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {toc.length > 0 && (
          <nav
            aria-label="Sommaire"
            className="mb-8 rounded-xl border p-5"
            style={{
              borderColor: `${brand.colors.blue[400]}30`,
              background: brand.colors.surface[2],
            }}
          >
            <p className="mb-3 text-sm font-semibold text-white">Sommaire</p>
            <ul className="space-y-1.5 text-sm">
              {toc.map((entry) => (
                <li
                  key={entry.id}
                  className={entry.level === 3 ? "pl-4" : undefined}
                >
                  <a
                    href={`#${entry.id}`}
                    className="text-zinc-300 hover:text-white"
                  >
                    {entry.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Prose */}
        <div
          className="prose-blog mt-6"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {related.length > 0 && (
          <aside aria-labelledby="related-articles" className="mt-12">
            <h2
              id="related-articles"
              className="mb-4 text-sm font-semibold text-white"
            >
              Articles associés
            </h2>
            <ul className="space-y-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/articles/${p.slug}`}
                    className="group block rounded-xl border p-4 transition-colors hover:border-white/25"
                    style={{
                      borderColor: `${brand.colors.blue[400]}30`,
                      background: brand.colors.surface[2],
                    }}
                  >
                    <span className="block text-sm font-medium text-white">
                      {p.title}
                    </span>
                    <span className="mt-1 block text-xs text-zinc-400">
                      {getCategoryLabel(p.category)} ·{" "}
                      {getFormatLabel(p.format)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Footer CTAs */}
        <div
          className="mt-10 rounded-xl border p-6"
          style={{
            borderColor: `${brand.colors.blue[400]}30`,
            background: brand.colors.surface[2],
          }}
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-white">Mes projets</p>
            <Link
              href="/projects"
              className="shrink-0 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color: brand.colors.blue[400] }}
            >
              Tous les projets →
            </Link>
          </div>

          <p className="mb-2 text-[11px] font-medium uppercase tracking-widest text-zinc-400">
            Produits
          </p>
          <div className="mb-5 flex flex-wrap gap-2">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: "#ffffff0d",
                  color: "#ffffff",
                  border: "1px solid #ffffff18",
                }}
              >
                {project.name}
              </Link>
            ))}
          </div>

          <p className="mb-2 text-[11px] font-medium uppercase tracking-widest text-zinc-400">
            Open source
          </p>
          <div className="flex flex-wrap gap-2">
            {openSourceProjects.map((project) => (
              <a
                key={project.name}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Voir ${project.name} sur GitHub`}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: "#ffffff0d",
                  color: "#ffffff",
                  border: "1px solid #ffffff18",
                }}
              >
                <GitHubIcon size={13} />
                {project.name}
                <ExternalLink size={11} />
              </a>
            ))}
          </div>

          <div
            className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: "var(--border-default)" }}
          >
            <p className="text-sm text-zinc-300">
              Un produit, un outil métier ou une idée à concrétiser ?
            </p>
            <Link
              href="/contact"
              className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition-opacity hover:opacity-85 sm:self-auto"
            >
              Discuter du projet
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
