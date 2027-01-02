import { brand } from "@/lib/brand";
import type { ToolEntry } from "@/lib/tools";
import { Check, ScanSearch } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const color = brand.colors.green[500];

const INFRALENS_CHECKS = [
  "DNS",
  "TLS",
  "Headers HTTP",
  "Sécurité",
  "Infrastructure",
  "Robots & sitemap",
];

export function FeaturedToolCard({ tool }: { tool: ToolEntry }) {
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
          {tool.logo && (
            <Image
              src={tool.logo.src}
              alt={tool.logo.alt}
              width={56}
              height={56}
              className="shrink-0"
            />
          )}
          <div>
            <h3 className="text-2xl font-bold text-white">{tool.name}</h3>
            <p
              className="text-[10px] font-semibold uppercase tracking-wider"
              style={{ color }}
            >
              Open Source
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
          {tool.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={tool.href}
            className="inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-85"
            style={{ backgroundColor: color }}
          >
            <ScanSearch size={15} aria-hidden="true" />
            Analyser un site
          </Link>
          {tool.caseStudyHref && (
            <Link
              href={tool.caseStudyHref}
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
              style={{ color }}
            />
            {check}
          </li>
        ))}
      </ul>
    </div>
  );
}
