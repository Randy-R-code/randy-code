import { PageShell } from "@/components/layout/page-shell";
import { brand } from "@/lib/brand";
import { Code2, Gauge, Lightbulb, Package, Target, Zap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Base — Randy Code",
  description:
    "Randy Rimbault, développeur fullstack TypeScript, web et mobile. Parcours, méthode, stack technique et contact.",
  alternates: { canonical: "/about" },
};

const stackTiers = [
  {
    label: "Principal",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    label: "Backend et données",
    items: [
      "Node.js",
      "Convex",
      "TanStack Start",
      "Prisma",
      "PostgreSQL",
      "Neon",
      "Upstash",
      "Zod",
    ],
  },
  {
    label: "Produit et infrastructure",
    items: [
      "Better Auth",
      "Stripe",
      "Resend",
      "Mux",
      "Inngest",
      "Vercel",
      "Scaleway",
    ],
  },
  {
    label: "Intelligence artificielle",
    items: ["Anthropic (Claude Code)", "OpenAI (ChatGPT)", "Mistral AI"],
  },
];

const values = [
  {
    icon: Code2,
    title: "Pragmatique",
    desc: "Je choisis les outils adaptés au problème, pas les plus tendance. La simplicité est une feature.",
  },
  {
    icon: Target,
    title: "Produit-first",
    desc: "Je code pour résoudre un problème business. La technique est au service de la valeur livrée.",
  },
  {
    icon: Lightbulb,
    title: "Autonome",
    desc: "Je prends des initiatives et je pose les bonnes questions avant de coder : vous n'avez pas à tout spécifier.",
  },
];

const domains = [
  {
    icon: Gauge,
    title: "Mécanique",
    tagline: "Diagnostic & précision",
    intro:
      "La mécanique m'a appris à lire un problème avant d'agir et à comprendre un système dans son ensemble. Sur des véhicules haut de gamme, il n'y a pas de place pour l'approximation.",
    points: [
      "Diagnostic et réparation sur véhicules haut de gamme",
      "Respect strict des normes constructeur",
      "Lecture de schémas et documentation technique",
      "Culture du détail et de la fiabilité",
    ],
  },
  {
    icon: Zap,
    title: "Électricité & installations",
    tagline: "Terrain & mise en œuvre",
    intro:
      "Les travaux d'électricité et les installations m'ont confronté au terrain : les plans ne correspondent jamais exactement à ce qu'on trouve sur place. Ça forme une vraie capacité d'adaptation.",
    points: [
      "Câblage, raccordement et mise en service",
      "Fabrication et installation d'enseignes lumineuses",
      "Travaux de rénovation et interventions chantier",
      "Adaptation aux contraintes terrain",
    ],
  },
  {
    icon: Package,
    title: "Logistique",
    tagline: "Flux & organisation",
    intro:
      "La logistique et la gestion de stock m'ont donné une vision de l'organisation, des flux et des priorités. Aujourd'hui encore, ça influence ma façon de concevoir un projet ou une interface.",
    points: [
      "Gestion complète d'entrepôt et optimisation des stocks",
      "Réception, stockage, expédition",
      "Coordination avec les équipes de production",
      "Suivi des commandes et respect des délais",
    ],
  },
  {
    icon: Code2,
    title: "Développement web & mobile",
    tagline: "Applications & produits",
    intro:
      "Le développement est venu compléter ce parcours de façon naturelle : construire des outils utiles, comprendre les besoins réels et livrer quelque chose de fiable, sur le web comme sur mobile.",
    points: [
      "Formation autodidacte structurée depuis 2025",
      "Applications web et mobiles (TypeScript, Next.js, React Native)",
      "Produits web et mobiles livrés de A à Z, publiés sur le web et sur les stores",
      "Veille technique et amélioration continue",
    ],
  },
];

const lessons = [
  "Un bon outil doit être simple à comprendre et facile à utiliser",
  "Les vrais problèmes sont souvent très concrets, pas théoriques",
  "La rigueur compte autant que la créativité",
  "Un système mal pensé crée vite des frictions inutiles",
];

export default function AboutPage() {
  return (
    <PageShell
      label="About Base"
      title="Randy Rimbault"
      tagline="Développeur fullstack TypeScript. Je construis des applications web et mobiles qui fonctionnent."
      color={brand.colors.blue[400]}
      icon="user"
    >
      {/* Bio */}
      <section className="mb-12">
        <div
          className="rounded-xl border p-6"
          style={{
            borderColor: `${brand.colors.blue[400]}18`,
            background: brand.colors.surface[2],
          }}
        >
          <p className="text-sm leading-relaxed text-zinc-300">
            Autodidacte, j&apos;ai appris le développement web en parallèle de
            mon activité professionnelle, en partant de JavaScript et React
            avant de me spécialiser en TypeScript et Next.js à travers des
            projets concrets.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Je conçois des applications complètes, web et mobiles : des sites
            vitrines aux produits avec authentification et IA intégrée,
            jusqu&apos;aux applications mobiles React Native publiées sur les
            stores. Mon approche : clarté du code, qualité de l&apos;expérience
            et valeur livrée.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            En parallèle, je développe mes propres produits, dont{" "}
            <span className="font-medium text-zinc-200">Liflow</span>,{" "}
            <span className="font-medium text-zinc-200">Flonexa</span>,{" "}
            <span className="font-medium text-zinc-200">Kidarys</span> et{" "}
            <span className="font-medium text-zinc-200">Nymelya</span>, deux
            jeux mobiles, des outils développeur gratuits et des projets open
            source. Ils me gardent proche des contraintes de quelqu&apos;un qui
            construit, publie et maintient.
          </p>
          <p className="mt-4 text-xs text-zinc-400">
            Retrouvez-les tous à{" "}
            <Link
              href="/projects"
              className="font-medium uppercase tracking-widest transition-opacity hover:opacity-80"
              style={{ color: brand.colors.blue[400] }}
            >
              Projects City →
            </Link>
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold text-white">Ma méthode</h2>
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {values.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border p-5"
              style={{
                borderColor: `${brand.colors.blue[400]}18`,
                background: brand.colors.surface[2],
              }}
            >
              <div
                className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${brand.colors.blue[400]}18` }}
              >
                <Icon size={14} style={{ color: brand.colors.blue[400] }} />
              </div>
              <h3 className="mb-1.5 text-sm font-semibold text-white">
                {title}
              </h3>
              <p className="text-sm text-zinc-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Parcours & expérience terrain */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold text-white">
          Parcours &amp; expérience terrain
        </h2>
        <div
          className="mb-6 rounded-xl border p-6"
          style={{
            borderColor: `${brand.colors.blue[400]}18`,
            background: brand.colors.surface[2],
          }}
        >
          <p className="text-sm leading-relaxed text-zinc-300">
            Avant le développement, j&apos;ai travaillé plusieurs années dans
            des métiers concrets : mécanique automobile, fabrication et
            installation électrique, logistique et gestion de stock. Ces postes
            demandaient autonomie, rigueur et adaptation face à des contraintes
            réelles, et m&apos;ont appris qu&apos;un bon outil doit être{" "}
            <span className="font-medium text-zinc-200">
              clair, fiable et réellement utile
            </span>
            .
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {domains.map(({ icon: Icon, title, tagline, intro, points }) => (
            <div
              key={title}
              className="rounded-xl border p-5"
              style={{
                borderColor: `${brand.colors.blue[400]}18`,
                background: brand.colors.surface[2],
              }}
            >
              <div className="mb-3 flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${brand.colors.blue[400]}18` }}
                >
                  <Icon size={16} style={{ color: brand.colors.blue[400] }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="text-xs text-zinc-400">{tagline}</p>
                </div>
              </div>
              <p className="mb-4 text-xs leading-relaxed text-zinc-400">
                {intro}
              </p>
              <ul className="space-y-1.5">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs text-zinc-400"
                  >
                    <span className="mt-0.5 text-zinc-400">—</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-4 rounded-xl border p-6"
          style={{
            borderColor: `${brand.colors.blue[400]}18`,
            background: brand.colors.surface[2],
          }}
        >
          <h3 className="mb-3 text-sm font-semibold text-white">
            Ce que mon parcours m&apos;a appris
          </h3>
          <ul className="space-y-2.5">
            {lessons.map((lesson) => (
              <li
                key={lesson}
                className="flex items-start gap-2 text-sm text-zinc-300"
              >
                <span className="mt-0.5 text-zinc-400">—</span>
                {lesson}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stack */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold text-white">
          Stack technique
        </h2>
        <div className="flex flex-col gap-4">
          {stackTiers.map((tier) => (
            <div key={tier.label}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                {tier.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {tier.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border px-3 py-1.5 text-xs font-medium text-zinc-300"
                    style={{
                      borderColor: `${brand.colors.blue[400]}18`,
                      background: brand.colors.surface[2],
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="mb-2 text-xl font-semibold text-white">Me contacter</h2>
        <p className="mb-6 text-sm text-zinc-400">
          Vous avez un projet, une question ou juste envie d&apos;échanger ?
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80"
          style={{
            backgroundColor: `${brand.colors.blue[400]}18`,
            color: brand.colors.blue[400],
            border: `1px solid ${brand.colors.blue[400]}30`,
          }}
        >
          Écrivez-moi →
        </Link>
      </section>
    </PageShell>
  );
}
