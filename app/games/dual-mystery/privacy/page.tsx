import { brand } from "@/lib/brand";
import { getGame } from "@/lib/games";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const game = getGame("dual-mystery");
const color = brand.colors.violet[400];

export const metadata: Metadata = {
  title: "Confidentialité — Dual Mystery | Randy Code",
  description:
    "Politique de confidentialité du jeu Dual Mystery : données traitées, services utilisés, durées de conservation et droits des utilisateurs.",
  alternates: { canonical: "/games/dual-mystery/privacy" },
  robots: game?.privacyReviewed ? undefined : { index: false, follow: true },
};

function Block({
  title,
  children,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-lg font-semibold text-white">{title}</h2>
      <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-zinc-300">
        {children}
      </div>
    </section>
  );
}

export default function DualMysteryPrivacyPage() {
  if (!game) notFound();

  return (
    <main className="flex-1 px-6 pt-8 pb-16">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          href="/games/dual-mystery"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-300"
        >
          <ArrowLeft size={12} />
          {game.name}
        </Link>

        <header className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Politique de confidentialité
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {game.name} · Mise à jour le{" "}
            <time dateTime="2026-12-24">24 décembre 2026</time>
          </p>
        </header>

        {!game.privacyReviewed && (
          <p
            role="note"
            className="mt-6 max-w-3xl rounded-xl border p-4 text-sm leading-relaxed text-zinc-300"
            style={{ borderColor: `${color}40`, background: `${color}0d` }}
          >
            Version en cours de vérification avant la publication du jeu.
          </p>
        )}

        <Block title="Éditeur">
          <p>
            Dual Mystery est édité par Randy Code. Pour toute question relative
            à cette politique ou à vos données, écrivez à{" "}
            <a
              href="mailto:support@randy-code.dev"
              className="underline underline-offset-2 hover:text-white"
            >
              support@randy-code.dev
            </a>
            .
          </p>
        </Block>

        <Block title="L'essentiel">
          <p>
            Dual Mystery est un jeu en ligne : pour réunir deux équipes, il
            échange des données avec un serveur. Il ne contient ni publicité, ni
            outil d&apos;analyse, ni traceur publicitaire, et ne propose aucun
            achat. Il n&apos;y a pas de compte : aucune adresse email n&apos;est
            demandée.
          </p>
        </Block>

        <Block title="Données traitées">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-white">
                Nom d&apos;équipe.
              </strong>{" "}
              Le nom que les joueurs saisissent pour leur équipe. Évitez
              d&apos;y mettre des informations personnelles.
            </li>
            <li>
              <strong className="font-medium text-white">
                Partie en cours.
              </strong>{" "}
              Les scores, les réponses aux défis, les indices débloqués et les
              accusations de chaque équipe, nécessaires au déroulement de la
              partie.
            </li>
            <li>
              <strong className="font-medium text-white">
                Jeton de siège.
              </strong>{" "}
              Un identifiant aléatoire par équipe, conservé sous forme de
              condensé (hash) sur le serveur, qui permet de reprendre la partie
              après une déconnexion.
            </li>
          </ul>
          <p>
            Ces données servent uniquement à faire fonctionner le jeu. Chaque
            appareil ne reçoit que les informations de sa propre équipe.
          </p>
        </Block>

        <Block title="Stockage sur votre appareil">
          <p>
            Le navigateur conserve dans son stockage local (localStorage) le
            jeton de session de la partie en cours, pour rejoindre à nouveau la
            partie, ainsi que votre préférence pour les effets sonores. Le jeu
            n&apos;utilise pas de cookies de suivi.
          </p>
        </Block>

        <Block title="Durées de conservation">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Une partie et ses données associées sont supprimées après 24
              heures sans activité, par un nettoyage exécuté toutes les heures.
            </li>
          </ul>
        </Block>

        <Block title="Services utilisés">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-white">Convex</strong> : base
              de données et fonctions serveur du jeu.
            </li>
            <li>
              <strong className="font-medium text-white">Vercel</strong> :
              hébergement du site du jeu.
            </li>
          </ul>
          <p>
            Ces prestataires peuvent traiter des données en dehors de
            l&apos;Union européenne, notamment aux États-Unis, dans le cadre des
            garanties prévues par le RGPD.
          </p>
        </Block>

        <Block title="Vos droits">
          <p>
            Les parties étant anonymes et supprimées automatiquement, il
            n&apos;existe pas de compte à supprimer. Pour demander l&apos;accès,
            la rectification ou la suppression d&apos;une partie, écrivez à{" "}
            <a
              href="mailto:support@randy-code.dev"
              className="underline underline-offset-2 hover:text-white"
            >
              support@randy-code.dev
            </a>{" "}
            en indiquant le code de la partie.
          </p>
        </Block>

        <Block title="Modifications">
          <p>
            Cette politique peut évoluer avec le jeu. La date de dernière mise à
            jour figure en haut de cette page.
          </p>
        </Block>
      </div>
    </main>
  );
}
