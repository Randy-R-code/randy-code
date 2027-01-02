import { FeaturedGameCard } from "@/components/games/featured-game-card";
import { GameCard } from "@/components/games/game-card";
import { GitHubIcon } from "@/components/github-icon";
import { HeroText } from "@/components/hero-text";
import { WorldMap } from "@/components/map/world-map";
import { PlayStoreIcon } from "@/components/play-store-icon";
import { ProjectLogo } from "@/components/project-logo";
import { posts } from "@/lib/blog";
import { getCategoryLabel } from "@/lib/blog-meta";
import { brand } from "@/lib/brand";
import { games } from "@/lib/games";
import { getFeaturedProjects, statusLabel } from "@/lib/projects";
import { tools } from "@/lib/tools";
import { Check, Clock, ExternalLink, ScanSearch, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredProjects = getFeaturedProjects();
const landingArticles = [
  ...posts.filter((p) => p.featured),
  ...posts.filter((p) => !p.featured),
].slice(0, 4);

const [infralens, ...otherTools] = tools;
const INFRALENS_CHECKS = [
  "DNS",
  "TLS",
  "Headers HTTP",
  "Sécurité",
  "Infrastructure",
  "Robots & sitemap",
];

const [flagshipGame, ...otherGames] = games;

const color = brand.colors.blue[400];
const toolsColor = brand.colors.green[500];
const gamesColor = brand.colors.violet[400];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col px-6 pt-12 pb-16">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <HeroText />
        <WorldMap />

        {/* Mon parcours */}
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-semibold text-white">
            Mon parcours
          </h2>
          <div
            className="flex flex-col gap-4 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between"
            style={{
              borderColor: "var(--border-default)",
              background: brand.colors.surface[2],
            }}
          >
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
              Je construis des applications complètes, du backend jusqu&apos;à
              la publication sur les stores. Avant le code, plusieurs années sur
              le terrain (mécanique, électricité, logistique) m&apos;ont appris
              à livrer des outils vraiment utilisables, pas juste fonctionnels.
            </p>
            <Link
              href="/about"
              className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-200 hover:text-white sm:self-auto"
              style={{ borderColor: "var(--border-default)" }}
            >
              Mon parcours en détail →
            </Link>
          </div>
        </section>

        {/* Projets phares */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">Projets phares</h2>
            <Link
              href="/projects"
              className="shrink-0 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color }}
            >
              Tous les projets →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {featuredProjects.map((project) => {
              const cardColor = project.type === "tool" ? toolsColor : color;
              return (
                <div
                  key={project.slug}
                  className="flex flex-col rounded-xl border p-6"
                  style={{
                    borderColor: `${cardColor}30`,
                    background: brand.colors.surface[2],
                  }}
                >
                  <div className="flex items-start gap-4">
                    {project.logo && (
                      <ProjectLogo
                        logo={project.logo}
                        size={56}
                        color={cardColor}
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold leading-tight text-white">
                          {project.name}
                        </h3>
                        {project.type === "tool" && (
                          <Wrench
                            size={16}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0"
                            style={{ color: cardColor }}
                          />
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span
                          className="inline-block w-fit rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${cardColor}18`,
                            color: cardColor,
                          }}
                        >
                          {statusLabel(project.status)}
                        </span>
                        {project.openSource && (
                          <span
                            className="inline-block w-fit rounded-md px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap uppercase tracking-wider text-zinc-300"
                            style={{ background: brand.colors.surface[3] }}
                          >
                            <span className="xs:hidden">OSS</span>
                            <span className="hidden xs:inline">
                              Open Source
                            </span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 flex-1 text-sm text-zinc-400">
                    {project.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md px-2 py-0.5 text-[10px] font-medium text-zinc-300"
                        style={{ background: brand.colors.surface[3] }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-medium text-zinc-300 hover:text-white"
                    >
                      Étude de cas →
                    </Link>
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:brightness-125"
                        style={{
                          borderColor: `${cardColor}30`,
                          backgroundColor: `${cardColor}0d`,
                          color: cardColor,
                        }}
                      >
                        <ExternalLink size={11} />
                        Voir le produit
                      </a>
                    )}
                    {project.repositoryUrl && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:brightness-125"
                        style={{
                          borderColor: `${cardColor}30`,
                          backgroundColor: `${cardColor}0d`,
                          color: cardColor,
                        }}
                      >
                        <GitHubIcon size={11} />
                        GitHub
                      </a>
                    )}
                  </div>
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 self-start rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:brightness-125"
                      style={{
                        borderColor: `${cardColor}30`,
                        backgroundColor: `${cardColor}0d`,
                        color: cardColor,
                      }}
                    >
                      <PlayStoreIcon size={11} />
                      Google Play
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Jeux */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">Jeux</h2>
            <Link
              href="/games"
              className="shrink-0 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color: gamesColor }}
            >
              Tous les jeux →
            </Link>
          </div>
          <FeaturedGameCard game={flagshipGame} />

          <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4">
            {otherGames.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        </section>

        {/* Outils développeur */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">
              Outils développeur
            </h2>
            <Link
              href="/tools"
              className="shrink-0 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color: toolsColor }}
            >
              Tous les outils →
            </Link>
          </div>

          <div
            className="grid gap-6 rounded-xl border p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center"
            style={{
              borderColor: `${toolsColor}60`,
              background: `radial-gradient(circle at top left, ${toolsColor}1f, transparent 60%), ${brand.colors.surface[2]}`,
            }}
          >
            <div>
              <div className="flex items-center gap-4">
                {infralens.logo && (
                  <Image
                    src={infralens.logo.src}
                    alt={infralens.logo.alt}
                    width={56}
                    height={56}
                    className="shrink-0"
                  />
                )}
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {infralens.name}
                  </h3>
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: toolsColor }}
                  >
                    Open Source
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
                {infralens.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={infralens.href}
                  className="inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-85"
                  style={{ backgroundColor: toolsColor }}
                >
                  <ScanSearch size={15} aria-hidden="true" />
                  Analyser un site
                </Link>
                {infralens.caseStudyHref && (
                  <Link
                    href={infralens.caseStudyHref}
                    className="text-xs font-medium text-zinc-300 hover:text-white"
                  >
                    Étude de cas →
                  </Link>
                )}
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-2">
              {INFRALENS_CHECKS.map((check) => (
                <li
                  key={check}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-zinc-300"
                  style={{ background: brand.colors.surface[3] }}
                >
                  <Check
                    size={13}
                    aria-hidden="true"
                    className="shrink-0"
                    style={{ color: toolsColor }}
                  />
                  {check}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-4">
            {otherTools.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                className="flex items-center gap-2.5 rounded-xl border p-4 text-sm font-medium text-zinc-300 transition-all duration-200 hover:text-white hover:brightness-125"
                style={{
                  borderColor: `${toolsColor}30`,
                  background: brand.colors.surface[2],
                }}
              >
                {tool.icon && (
                  <tool.icon
                    size={16}
                    aria-hidden="true"
                    className="shrink-0"
                    style={{ color: toolsColor }}
                  />
                )}
                {tool.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Articles */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">
              Articles à la une
            </h2>
            <Link
              href="/articles"
              className="shrink-0 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color }}
            >
              Tous les articles →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {landingArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/articles/${post.slug}`}
                className="group"
              >
                <article
                  className="flex h-full flex-col overflow-hidden rounded-xl border transition-shadow duration-300 group-hover:shadow-xl"
                  style={{
                    borderColor: `${color}18`,
                    background: brand.colors.surface[2],
                  }}
                >
                  {post.coverImage && (
                    <div className="relative aspect-video w-full overflow-hidden bg-zinc-800">
                      <Image
                        src={post.coverImage}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <p
                      className="text-[10px] font-medium uppercase tracking-widest"
                      style={{ color }}
                    >
                      {getCategoryLabel(post.category)}
                    </p>
                    <h3 className="flex-1 text-sm font-semibold leading-snug text-white transition-colors group-hover:text-blue-300">
                      {post.title}
                    </h3>
                    <span className="flex items-center gap-1 text-[11px] text-zinc-400">
                      <Clock size={10} />
                      {post.readingTime} min
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <section
          className="mt-16 rounded-2xl border p-8 text-center"
          style={{
            borderColor: "var(--border-default)",
            background: brand.colors.surface[2],
          }}
        >
          <h2 className="text-lg font-semibold text-white">
            Un produit, un outil métier ou une idée à concrétiser ?
          </h2>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-85"
          >
            Discuter du projet
          </Link>
        </section>
      </div>
    </main>
  );
}
