import { GameArticleLink } from "@/components/games/game-article-link";
import { GameScreenshots } from "@/components/games/game-screenshots";
import { brand } from "@/lib/brand";
import { gameStatusLabel, getGame } from "@/lib/games";
import { buildVideoGameSchema } from "@/lib/json-ld";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const game = getGame("je-coinche");
const color = game?.accent ?? "#F2B544";

export const metadata: Metadata = {
  title: "Je Coinche ! — Belote coinchée en ligne | Randy Code",
  description:
    "Je Coinche !, belote coinchée multijoueur en ligne : quatre joueurs, deux équipes, salons privés par code. Sans inscription obligatoire, sans publicité.",
  alternates: { canonical: "/games/je-coinche" },
  openGraph: {
    title: "Je Coinche ! — Belote coinchée en ligne",
    description:
      "La coinche entre amis, où que vous soyez. Un jeu de cartes multijoueur en français, bientôt sur mobile.",
    url: "/games/je-coinche",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Je Coinche ! — Belote coinchée en ligne",
    description:
      "La coinche entre amis, où que vous soyez. Un jeu de cartes multijoueur en français, bientôt sur mobile.",
  },
};

const steps = [
  "Créez un salon privé et partagez son code à six caractères.",
  "Réunissez quatre joueurs, répartis en deux équipes.",
  "Enchérissez : annoncez un contrat, passez, coinchez ou surcoinchez.",
  "Jouez vos cartes en les faisant glisser sur le tapis, jusqu'au score cible choisi par l'hôte.",
];

const rules = [
  {
    name: "Enchères",
    desc: "Contrats à couleur, annonce à son tour, passes.",
  },
  {
    name: "Coinche et surcoinche",
    desc: "Le contrat double (coinche), puis quadruple (surcoinche).",
  },
  {
    name: "Capot et générale",
    desc: "Les deux contrats spéciaux : tous les plis pour l'équipe, ou pour un seul joueur.",
  },
  {
    name: "Belote-rebelote",
    desc: "Le roi et la dame d'atout, annoncés comme à la table.",
  },
  {
    name: "Options de l'hôte",
    desc: "Tout Atout, Sans Atout et annonces classiques (tierce, cinquante, cent, carré), désactivés par défaut.",
  },
  {
    name: "Un serveur arbitre",
    desc: "Les règles sont appliquées côté serveur : personne ne peut tricher sur son téléphone.",
  },
];

const features = [
  "Jouez tout de suite en invité : un pseudonyme et un avatar suffisent, sans inscription.",
  "Créez un compte facultatif par email pour retrouver votre profil et vos statistiques.",
  "Réagissez avec des réactions et des messages prédéfinis, pour garder la table chaleureuse.",
  "Suivez vos statistiques : contrats, scores et résultats.",
  "Jouez en portrait ou en paysage, avec un tapis qui occupe presque tout l'écran.",
  "Réglez sons, vibrations et vitesse des animations sans toucher aux règles.",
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

export default function JeCoinchePage() {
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
            Je Coinche ! est une belote coinchée multijoueur en ligne, en
            français. Quatre joueurs humains, deux équipes, et un salon privé
            qu&apos;on rejoint avec un simple code : il suffit de réunir vos
            amis ou votre famille, où qu&apos;ils soient.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
            Pas de casino, pas de gadgets : une table lisible, des règles
            respectées et l&apos;ambiance d&apos;une vraie partie.
          </p>
        </div>

        <Section title="Captures d'écran">
          <GameScreenshots game={game} />
        </Section>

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

        <Section title="Les règles">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rules.map((rule) => (
              <div
                key={rule.name}
                className="rounded-xl border p-4"
                style={{
                  borderColor: "var(--border-subtle)",
                  background: brand.colors.surface[1],
                }}
              >
                <h3 className="text-sm font-semibold text-white">
                  {rule.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Une table pensée pour jouer ensemble">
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
              Je Coinche ! arrive bientôt sur Google Play. La version Android
              sort en premier, une version iOS pourra suivre.
            </p>
          </div>
        </Section>

        {game.articleSlug && (
          <Section title="Dans les coulisses">
            <GameArticleLink
              slug={game.articleSlug}
              color={color}
              readLabel="Lire l'article"
            />
          </Section>
        )}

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
              href="/games/je-coinche/privacy"
              className="transition-colors hover:text-white"
            >
              Politique de confidentialité
            </Link>
            <Link
              href="/games/je-coinche/delete-account"
              className="transition-colors hover:text-white"
            >
              Supprimer mon compte
            </Link>
          </nav>
        </footer>
      </div>
    </main>
  );
}
