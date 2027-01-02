import { brand } from "@/lib/brand";
import { gameStatusLabel, getGame } from "@/lib/games";
import { buildVideoGameSchema } from "@/lib/json-ld";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const game = getGame("dual-mystery");
const color = brand.colors.violet[400];
const playUrl = "https://dual-mystery.vercel.app";

export const metadata: Metadata = {
  title: "Dual Mystery — Jeu d'enquête familial | Randy Code",
  description:
    "Dual Mystery, un jeu d'enquête familial à jouer sur deux téléphones : deux équipes, des indices privés, des mini-défis et une accusation finale. Gratuit, sans compte.",
  alternates: { canonical: "/games/dual-mystery" },
  openGraph: {
    title: "Dual Mystery — Jeu d'enquête familial",
    description:
      "Deux équipes. Deux perspectives. Une seule vérité. Un jeu d'enquête en français, jouable dans le navigateur sur deux téléphones.",
    url: "/games/dual-mystery",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dual Mystery — Jeu d'enquête familial",
    description:
      "Deux équipes. Deux perspectives. Une seule vérité. Un jeu d'enquête en français, jouable dans le navigateur sur deux téléphones.",
  },
};

const steps = [
  "Créez une partie, choisissez un dossier et partagez le code à six caractères, le lien ou le QR code de chaque équipe.",
  "Chaque équipe rejoint depuis son propre téléphone. Un troisième appareil peut servir de maître du jeu.",
  "Relevez les mini-défis du chapitre pour débloquer des indices que seule votre équipe voit, puis échangez-les à l'oral.",
  "Au final, chaque équipe formule une accusation : qui, pourquoi, où et comment.",
];

const challenges = [
  {
    name: "Buzzer",
    desc: "Le premier à buzzer tente de répondre, l'autre équipe peut reprendre la main.",
  },
  {
    name: "Juste nombre",
    desc: "Chaque équipe estime une valeur en secret : la plus proche l'emporte.",
  },
  {
    name: "Enchères",
    desc: "Une équipe s'engage à citer un maximum d'éléments, l'autre compte et valide.",
  },
  {
    name: "Mémoire",
    desc: "Une illustration s'affiche quelques secondes, puis trois questions sur ce qu'on a vu.",
  },
  {
    name: "Bluff",
    desc: "Défendez une affirmation, vraie ou fausse, face à l'autre équipe qui doit trancher.",
  },
  {
    name: "Connexion",
    desc: "Trouvez ce qui relie des mots, des symboles ou des images, avant l'autre équipe.",
  },
  {
    name: "Synchronisation",
    desc: "Les deux équipes choisissent en secret : il faut penser de la même façon.",
  },
];

const dossiers = [
  {
    number: "001",
    name: "La disparition du Père Noël",
    desc: "Une tempête, six suspects et un traîneau immobilisé.",
  },
  {
    number: "002",
    name: "L'Express de la treizième heure",
    desc: "Un train de Noël, une lettre impossible et une heure qui n'existe pas.",
  },
  {
    number: "003",
    name: "Le Bal des imposteurs",
    desc: "Six invités masqués, un écrin vide et une septième invitation.",
  },
];

const features = [
  "Deux équipes, deux téléphones : chacune ne voit que ses propres indices, gardés côté serveur.",
  "Mode automatique ou maître du jeu humain, qui peut mettre en pause, arbitrer et corriger les scores.",
  "Gratuit et sans compte : un code de partie suffit pour rejoindre.",
  "Sept effets sonores synthétisés, qu'un seul appareil diffuse et que l'on peut couper.",
  "Une identité sombre et élégante, pensée pour une soirée en famille.",
];

function Section({
  title,
  children,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

export default function DualMysteryPage() {
  if (!game) notFound();
  const status = gameStatusLabel(game.status);

  return (
    <main className="flex-1 px-6 pt-8 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildVideoGameSchema(game)),
        }}
      />
      <div className="mx-auto w-full max-w-5xl">
        <Link
          href="/games"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-300"
        >
          <ArrowLeft size={12} />
          Games Arcade
        </Link>

        <header
          className="relative mt-8 overflow-hidden rounded-2xl border"
          style={{ borderColor: `${color}30` }}
        >
          <Image
            src={game.banner.src}
            alt=""
            width={game.banner.width}
            height={game.banner.height}
            priority
            className="h-auto w-full"
          />
        </header>

        <div className="mt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-block rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
              style={{ backgroundColor: `${color}18`, color }}
            >
              {status.fr}
            </span>
            <span className="text-xs text-zinc-400">{game.genre.fr}</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            {game.name}
          </h1>
          <p className="max-w-2xl text-lg font-medium leading-snug text-white">
            {game.tagline.fr}
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-300">
            Dual Mystery est un jeu d&apos;enquête familial, en français, à
            jouer sur deux téléphones. Deux équipes enquêtent sur la même
            affaire, chacune avec ses propres indices, et doivent les confronter
            à l&apos;oral pour faire éclater la vérité.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
            Pas d&apos;installation, pas de compte : une soirée, quelques
            téléphones et une affaire à résoudre ensemble.
          </p>
          <a
            href={playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
            style={{ borderColor: `${color}50`, background: `${color}18` }}
          >
            Jouer dans le navigateur
            <ExternalLink size={14} />
          </a>
        </div>

        <Section title="Le principe">
          <ol className="grid gap-3 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li
                key={step}
                className="flex gap-4 rounded-xl border p-4"
                style={{
                  borderColor: `${color}20`,
                  background: brand.colors.surface[2],
                }}
              >
                <span className="font-mono text-sm font-bold" style={{ color }}>
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-zinc-300">{step}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Les mini-défis">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((challenge) => (
              <div
                key={challenge.name}
                className="rounded-xl border p-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  background: brand.colors.surface[1],
                }}
              >
                <h3 className="text-sm font-semibold text-white">
                  {challenge.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {challenge.desc}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Chaque dossier enchaîne quatorze défis répartis en chapitres.
          </p>
        </Section>

        <Section title="Les dossiers">
          <ul className="grid gap-3 sm:grid-cols-3">
            {dossiers.map((dossier) => (
              <li
                key={dossier.number}
                className="rounded-xl border p-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  background: brand.colors.surface[1],
                }}
              >
                <span className="font-mono text-xs font-bold" style={{ color }}>
                  {dossier.number}
                </span>
                <h3 className="mt-1.5 text-sm font-semibold text-white">
                  {dossier.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {dossier.desc}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Une enquête pensée pour jouer ensemble">
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="rounded-xl border p-4 text-sm leading-relaxed text-zinc-300"
                style={{
                  borderColor: "var(--border-subtle)",
                  background: brand.colors.surface[1],
                }}
              >
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Sans publicité. Sans outil d&apos;analyse. Sans pression.
          </p>
        </Section>

        <Section title="Disponibilité">
          <div
            className="flex flex-col gap-3 rounded-xl border p-6"
            style={{
              borderColor: `${color}30`,
              background: brand.colors.surface[2],
            }}
          >
            <p className="text-sm leading-relaxed text-zinc-300">
              Dual Mystery est jouable gratuitement dans le navigateur de votre
              téléphone, en français. Il n&apos;existe pas d&apos;application
              sur les stores pour le moment.
            </p>
          </div>
        </Section>

        <footer
          className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-xs text-zinc-400"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <p>
            Développé par{" "}
            <Link href="/" className="text-zinc-300 hover:text-white">
              Randy Code
            </Link>
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link
              href="/games/dual-mystery/privacy"
              className="transition-colors hover:text-white"
            >
              Politique de confidentialité
            </Link>
          </nav>
        </footer>
      </div>
    </main>
  );
}
