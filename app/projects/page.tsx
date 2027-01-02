import { GitHubIcon } from "@/components/github-icon";
import { PageShell } from "@/components/layout/page-shell";
import { PlayStoreIcon } from "@/components/play-store-icon";
import { ProjectLogo } from "@/components/project-logo";
import { ProjectShowcaseCard } from "@/components/projects/project-showcase-card";
import { brand } from "@/lib/brand";
import { openSourceProjects } from "@/lib/open-source";
import { getProject, projects, statusLabel } from "@/lib/projects";
import { ExternalLink, Package, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects City — Randy Code",
  description:
    "Projets de Randy Rimbault, développeur fullstack TypeScript : applications web et mobiles (Liflow, Flonexa, Kidarys, Nymelya), outils, sites clients et open source.",
  alternates: { canonical: "/projects" },
};

const openSourceSlugs = new Set(
  openSourceProjects.map((project) => project.projectSlug),
);
const [flagshipProject, ...listedProjects] = projects.filter(
  (project) => !openSourceSlugs.has(project.slug),
);
const flagshipOpenSource = getProject("infralens");
const otherOpenSourceProjects = openSourceProjects.filter(
  (project) => project.projectSlug !== "infralens",
);

export default function ProjectsPage() {
  return (
    <PageShell
      label="Projects City"
      title="Projets réalisés"
      tagline="Des problèmes réels, des solutions concrètes, des résultats mesurables."
      color={brand.colors.blue[400]}
      icon="building2"
    >
      <ProjectShowcaseCard project={flagshipProject} />

      <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
        {listedProjects.map((project) => {
          const cardColor =
            project.type === "tool"
              ? brand.colors.green[500]
              : brand.colors.blue[400];
          return (
            <article
              key={project.slug}
              className="flex flex-col gap-4 rounded-xl border p-6"
              style={{
                borderColor: `${cardColor}18`,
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
                    <h2 className="text-lg font-semibold leading-tight text-white">
                      {project.name}
                    </h2>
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
                        <span className="hidden xs:inline">Open Source</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap content-start gap-1.5 lg:min-h-11">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: `${cardColor}18`,
                      color: cardColor,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 text-sm">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Problème
                  </span>
                  <p className="mt-0.5 text-zinc-400">{project.problem}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Solution
                  </span>
                  <p className="mt-0.5 text-zinc-400">{project.solution}</p>
                </div>
                <div>
                  <span
                    className="text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: cardColor }}
                  >
                    Résultat
                  </span>
                  <p className="mt-0.5 font-medium text-zinc-300">
                    {project.result}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-2">
                <div className="flex items-center gap-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-medium"
                    style={{ color: cardColor }}
                  >
                    Étude de cas →
                  </Link>
                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium"
                      style={{ color: cardColor }}
                    >
                      Voir le projet <ExternalLink size={11} />
                    </a>
                  )}
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium"
                      style={{ color: cardColor }}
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
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-medium"
                    style={{ color: cardColor }}
                  >
                    <PlayStoreIcon size={11} />
                    Google Play
                  </a>
                )}
                {project.relatedArticleSlug && (
                  <Link
                    href={`/articles/${project.relatedArticleSlug}`}
                    className="text-xs font-medium"
                    style={{ color: cardColor }}
                  >
                    Lire l&apos;article →
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-16">
        <h2 className="mb-2 text-xl font-semibold text-white">Open Source</h2>
        <p className="mb-6 max-w-xl text-sm text-zinc-400">
          Des projets et packages publics conçus pour être utilisés, explorés et
          contribués.
        </p>
        {flagshipOpenSource && (
          <div className="mb-4 md:mb-6">
            <ProjectShowcaseCard project={flagshipOpenSource} />
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {otherOpenSourceProjects.map((project) => (
            <div
              key={project.name}
              className="flex flex-col gap-3 rounded-xl border p-5"
              style={{
                borderColor: `${brand.colors.blue[400]}18`,
                background: brand.colors.surface[2],
              }}
            >
              <div className="flex items-center gap-2">
                <Package
                  size={15}
                  aria-hidden="true"
                  style={{ color: brand.colors.blue[400] }}
                />
                <h3 className="text-base font-semibold text-white">
                  {project.name}
                </h3>
              </div>
              <p className="text-[11px] font-medium text-zinc-400">
                {project.tags.join(" · ")}
              </p>
              <p className="text-sm text-zinc-400">{project.description}</p>
              <div className="mt-auto flex flex-col gap-2">
                <div className="flex items-center gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Voir ${project.name} sur GitHub`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: brand.colors.blue[400] }}
                  >
                    <GitHubIcon size={13} />
                    GitHub
                    <ExternalLink size={10} />
                  </a>
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Voir la démo de ${project.name}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: brand.colors.blue[400] }}
                    >
                      Voir la démo
                      <ExternalLink size={10} />
                    </a>
                  )}
                  {project.npmUrl && (
                    <a
                      href={project.npmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Voir ${project.name} sur npm`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: brand.colors.blue[400] }}
                    >
                      npm
                      <ExternalLink size={10} />
                    </a>
                  )}
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Voir ${project.name} sur Google Play`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: brand.colors.blue[400] }}
                    >
                      <PlayStoreIcon size={11} />
                      Google Play
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
                {project.projectSlug && (
                  <Link
                    href={`/projects/${project.projectSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: brand.colors.blue[400] }}
                  >
                    Détails et captures →
                  </Link>
                )}
                {project.articleSlug && (
                  <Link
                    href={`/articles/${project.articleSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: brand.colors.blue[400] }}
                  >
                    Lire l&apos;article →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div
        className="mt-12 rounded-xl border p-6"
        style={{ borderColor: `${brand.colors.blue[400]}30` }}
      >
        <h2 className="text-lg font-semibold text-white">
          Un projet en tête ?
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Discutons-en. Je travaille avec des entrepreneurs et des équipes pour
          transformer des idées en produits qui fonctionnent.
        </p>
        <a
          href="/contact"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80"
          style={{
            backgroundColor: `${brand.colors.blue[400]}18`,
            color: brand.colors.blue[400],
            border: `1px solid ${brand.colors.blue[400]}30`,
          }}
        >
          Me contacter →
        </a>
      </div>
    </PageShell>
  );
}
