import { getGame } from "@/lib/games";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const game = getGame("je-coinche");

export const metadata: Metadata = {
  title: "Supprimer mon compte — Je Coinche ! | Randy Code",
  description:
    "Comment supprimer votre compte et vos données dans Je Coinche ! : étapes dans l'application, données supprimées ou conservées, demande par email.",
  alternates: { canonical: "/games/je-coinche/delete-account" },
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

export default function JeCoincheDeleteAccountPage() {
  if (!game) notFound();

  return (
    <main className="flex-1 px-6 pt-8 pb-16">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          href="/games/je-coinche"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-300"
        >
          <ArrowLeft size={12} />
          {game.name}
        </Link>

        <header className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Supprimer mon compte
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {game.name} · Éditeur : Randy Code
          </p>
        </header>

        <Block title="Depuis l'application">
          <p>
            Les joueurs invités comme les joueurs avec un compte peuvent
            supprimer leurs données directement dans Je Coinche !.
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Ouvrez Je Coinche ! et rendez-vous sur votre profil.</li>
            <li>Touchez « Gérer le compte ».</li>
            <li>
              Maintenez le bouton « Maintiens pour supprimer » pendant 5
              secondes.
            </li>
          </ol>
          <p>
            La suppression est refusée tant qu&apos;une partie est en cours :
            terminez-la ou abandonnez-la d&apos;abord.
          </p>
        </Block>

        <Block title="Ce qui est supprimé">
          <ul className="list-disc space-y-2 pl-5">
            <li>Votre présence dans les salons d&apos;attente.</li>
            <li>
              Votre pseudonyme et votre avatar, remplacés par un pseudonyme «
              supprimé » et l&apos;avatar par défaut, y compris sur vos parties
              passées.
            </li>
            <li>
              Votre compte et votre identité de connexion, dont votre adresse
              email si vous en aviez renseigné une.
            </li>
          </ul>
        </Block>

        <Block title="Ce qui est conservé">
          <p>
            Les résultats et statistiques agrégés des parties terminées sont
            conservés, mais anonymisés : ils ne sont plus rattachés à votre
            identité. Ils sont nécessaires pour que les statistiques des autres
            joueurs de ces parties restent exactes. Les journaux de partie
            temporaires sont supprimés automatiquement dans les délais indiqués
            dans la{" "}
            <Link
              href="/games/je-coinche/privacy"
              className="underline underline-offset-2 hover:text-white"
            >
              politique de confidentialité
            </Link>
            .
          </p>
        </Block>

        <Block title="Vous ne pouvez pas ouvrir l'application ?">
          <p>
            Écrivez-nous depuis l&apos;adresse email associée à votre compte, ou
            précisez votre pseudonyme, à{" "}
            <a
              href="mailto:support@randy-code.dev?subject=Suppression%20de%20compte%20Je%20Coinche%20!"
              className="underline underline-offset-2 hover:text-white"
            >
              support@randy-code.dev
            </a>
            . Nous traiterons votre demande de suppression.
          </p>
        </Block>
      </div>
    </main>
  );
}
