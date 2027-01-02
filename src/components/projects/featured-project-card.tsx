import { ProjectLogo } from "@/components/project-logo";
import { brand } from "@/lib/brand";
import { type Project, statusLabel } from "@/lib/projects";
import { Check, ExternalLink } from "lucide-react";
import Link from "next/link";

const color = brand.colors.blue[400];

export function FeaturedProjectCard({
  project,
  highlights,
}: {
  project: Project;
  highlights: string[];
}) {
  return (
    <div
      className="grid gap-6 rounded-xl border p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center"
      style={{
        borderColor: `${color}60`,
        background: `radial-gradient(circle at top left, ${color}1f, transparent 60%), ${brand.colors.surface[2]}`,
      }}
    >
      <div>
        <div className="flex items-center gap-4">
          {project.logo && (
            <ProjectLogo logo={project.logo} size={56} color={color} />
          )}
          <div>
            <h3 className="text-2xl font-bold text-white">{project.name}</h3>
            <p
              className="text-[10px] font-semibold uppercase tracking-wider"
              style={{ color }}
            >
              {statusLabel(project.status)}
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
          {project.tagline}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-85"
              style={{ backgroundColor: color }}
            >
              <ExternalLink size={15} aria-hidden="true" />
              Voir le produit
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="text-xs font-medium text-zinc-300 hover:text-white"
          >
            Étude de cas →
          </Link>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-2">
        {highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-zinc-300"
            style={{ background: brand.colors.surface[3] }}
          >
            <Check
              size={13}
              aria-hidden="true"
              className="shrink-0"
              style={{ color }}
            />
            {highlight}
          </li>
        ))}
      </ul>
    </div>
  );
}
