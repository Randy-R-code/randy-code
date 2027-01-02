import { PageShell } from "@/components/layout/page-shell";
import { brand } from "@/lib/brand";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lab Zone — Randy Code",
  description:
    "Expérimentations techniques de Randy : IA, prototypes, idées en cours. Un espace pour tester sans contraintes.",
  alternates: { canonical: "/lab" },
};

const experiments = [
  {
    id: "01",
    title: "Assistant IA personnel — Hermes Agent",
    status: "Usage quotidien",
    statusColor: brand.colors.blue[400],
    tags: ["Hermes Agent", "Automation", "Assistant IA"],
    desc: "Hermes Agent, un agent IA open source, a remplacé OpenClaw dans mon quotidien. Il trie mes mails, gère un calendrier partagé, envoie des rappels et garde une mémoire à jour : deux fois par jour, un memory-sync la met à jour pour chacun de mes bots. Il analyse aussi mes dépôts de code et me propose des corrections. Plusieurs bots, tous basés sur Hermes Agent, se partagent les usages : code, organisation familiale, vie perso.",
  },
  {
    id: "02",
    title: "Boilerplate SaaS — Convex",
    status: "Réutilisé activement",
    statusColor: brand.colors.blue[400],
    tags: ["Convex", "TanStack Start", "SaaS Boilerplate"],
    desc: "Starter interne pour lancer un SaaS rapidement, réutilisé sur mes projets clients et produits : Convex remplace Prisma/PostgreSQL pour la base de données et le temps réel, avec auth, facturation, uploads et analytics déjà câblés.",
  },
  {
    id: "03",
    title: "Boilerplate mobile — Expo & Convex",
    status: "Réutilisé activement",
    statusColor: brand.colors.blue[400],
    tags: ["Expo", "React Native", "Convex", "Better Auth"],
    desc: "Deuxième starter interne, pensé mobile et réutilisé sur les mêmes projets : React Native (Expo) sur le même socle Convex/Better Auth que le boilerplate web, pour lancer une app aussi vite qu'un SaaS.",
  },
  {
    id: "04",
    title: "Game Development — Mobile",
    status: "Disponible",
    statusColor: brand.colors.blue[400],
    tags: ["React Native", "Expo", "Convex", "TypeScript"],
    desc: "Exploration du développement de jeux mobiles, de la conception à la publication : gameplay, progression, game feel, identité visuelle et mise en ligne sur les stores. Trois jeux en sont nés : As It Should Be, un puzzle de logique disponible sur Google Play, Je Coinche !, une belote coinchée multijoueur en ligne, bientôt disponible, et Dual Mystery, un jeu d'enquête familial jouable dans le navigateur.",
    link: {
      href: "/games",
      label: "Découvrir les jeux",
    },
  },
];

const radarItems = [
  {
    title: "RAG & recherche sémantique",
    status: "À explorer",
    desc: "Expérimenter la recherche sémantique, les embeddings et les réponses sourcées sur des données réelles.",
    tags: ["Embeddings", "Retrieval", "Reranking", "Citations"],
  },
  {
    title: "Agents & tool calling",
    status: "En exploration",
    desc: "Explorer des workflows agentiques capables d'utiliser des outils, d'enchaîner des actions et de travailler avec davantage d'autonomie.",
    tags: ["Agents", "Tools", "MCP", "Automation"],
  },
  {
    title: "Publication iOS",
    status: "À explorer",
    desc: "Porter mes applications et mes jeux, aujourd'hui sur Android, vers l'App Store : signature, TestFlight et règles de review propres à Apple.",
    tags: ["App Store", "TestFlight", "EAS", "Expo"],
  },
];

export default function LabPage() {
  return (
    <PageShell
      label="Lab Zone"
      title="Expérimentations"
      tagline="Des idées qu'on teste. Certaines deviennent des produits, d'autres restent des preuves de concept."
      color={brand.colors.blue[400]}
      icon="flask"
    >
      <div className="flex flex-col gap-3 sm:gap-5">
        {experiments.map((exp) => (
          <article
            key={exp.id}
            className="rounded-xl border p-6"
            style={{
              borderColor: `${brand.colors.blue[400]}18`,
              background: brand.colors.surface[2],
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: brand.colors.blue[400] }}
                >
                  Expérience #{exp.id}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: `${exp.statusColor}15`,
                    color: exp.statusColor,
                  }}
                >
                  {exp.status}
                </span>
              </div>
              <div className="flex flex-wrap justify-end gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md px-2 py-0.5 text-[10px] font-medium text-zinc-400"
                    style={{ background: brand.colors.surface[3] }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <h2 className="mt-3 text-base font-semibold text-white">
              {exp.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {exp.desc}
            </p>
            {exp.link && (
              <Link
                href={exp.link.href}
                className="mt-3 inline-block text-xs font-medium"
                style={{ color: brand.colors.violet[400] }}
              >
                {exp.link.label} →
              </Link>
            )}
          </article>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Sur le radar
        </h2>
        <p className="mb-4 max-w-xl text-xs text-zinc-500">
          Des sujets que j&apos;explore ou que j&apos;aimerais approfondir — pas
          nécessairement de futurs projets.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {radarItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-lg border p-4"
              style={{
                borderColor: `${brand.colors.blue[400]}10`,
                background: brand.colors.surface[1],
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: `${brand.colors.blue[400]}15`,
                    color: brand.colors.blue[400],
                  }}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                {item.desc}
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md px-2 py-0.5 text-[10px] font-medium text-zinc-500"
                    style={{ background: brand.colors.surface[2] }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
