import { GitHubIcon } from "@/components/github-icon";
import { PlayStoreIcon } from "@/components/play-store-icon";
import { ProjectLogo } from "@/components/project-logo";
import { brand } from "@/lib/brand";
import { type Project, statusLabel } from "@/lib/projects";
import { ExternalLink, Wrench } from "lucide-react";
import Link from "next/link";

const linkClass =
  "inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-200 hover:brightness-125";

export function ProjectShowcaseCard({ project }: { project: Project }) {
  const color =
    project.type === "tool" ? brand.colors.green[500] : brand.colors.blue[400];
  const linkStyle = {
    borderColor: `${color}30`,
    backgroundColor: `${color}0d`,
    color,
  };

  return (
    <article
      className="flex flex-col gap-8 rounded-2xl border p-6 sm:p-8"
      style={{
        borderColor: `${color}50`,
        background: `radial-gradient(circle at top left, ${color}1f, transparent 60%), ${brand.colors.surface[2]}`,
      }}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div className="flex items-start gap-4">
          {project.logo && (
            <ProjectLogo logo={project.logo} size={64} color={color} />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-bold leading-tight text-white">
                {project.name}
              </h2>
              {project.type === "tool" && (
                <Wrench
                  size={18}
                  aria-hidden="true"
                  className="shrink-0"
                  style={{ color }}
                />
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className="inline-block w-fit rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                style={{ backgroundColor: `${color}18`, color }}
              >
                {statusLabel(project.status)}
              </span>
              {project.openSource && (
                <span
                  className="inline-block w-fit rounded-md px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap uppercase tracking-wider text-zinc-300"
                  style={{ background: brand.colors.surface[3] }}
                >
                  Open Source
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 lg:max-w-sm lg:justify-end">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md px-2.5 py-1 text-[11px] font-medium"
              style={{ backgroundColor: `${color}18`, color }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <div
          className="rounded-xl p-5"
          style={{ background: brand.colors.surface[3] }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Problème
          </span>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.problem}
          </p>
        </div>
        <div
          className="rounded-xl p-5"
          style={{ background: brand.colors.surface[3] }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            Solution
          </span>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.solution}
          </p>
        </div>
        <div
          className="rounded-xl border p-5"
          style={{ borderColor: `${color}40`, background: `${color}0d` }}
        >
          <span
            className="text-[10px] font-semibold uppercase tracking-wider"
            style={{ color }}
          >
            Résultat
          </span>
          <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-200">
            {project.result}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-85"
          style={{ backgroundColor: color }}
        >
          Étude de cas →
        </Link>
        {project.projectUrl && (
          <a
            href={project.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            style={linkStyle}
          >
            Voir le projet <ExternalLink size={11} />
          </a>
        )}
        {project.repositoryUrl && (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            style={linkStyle}
          >
            <GitHubIcon size={12} />
            GitHub
          </a>
        )}
        {project.playStoreUrl && (
          <a
            href={project.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            style={linkStyle}
          >
            <PlayStoreIcon size={12} />
            Google Play
          </a>
        )}
        {project.relatedArticleSlug && (
          <Link
            href={`/articles/${project.relatedArticleSlug}`}
            className="text-xs font-medium"
            style={{ color }}
          >
            Lire l&apos;article →
          </Link>
        )}
      </div>
    </article>
  );
}
