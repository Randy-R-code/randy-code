import { brand } from "@/lib/brand";
import { getGame } from "@/lib/games";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const game = getGame("je-coinche");
const color = brand.colors.violet[400];

export const metadata: Metadata = {
  title: "Confidentialité — Je Coinche ! | Randy Code",
  description:
    "Politique de confidentialité du jeu mobile Je Coinche ! : données traitées, services utilisés, durées de conservation et droits des utilisateurs.",
  alternates: { canonical: "/games/je-coinche/privacy" },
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

export default function JeCoinchePrivacyPage() {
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
            Politique de confidentialité
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {game.name} · Mise à jour le{" "}
            <time dateTime="2026-12-03">3 décembre 2026</time>
          </p>
        </header>

        {!game.privacyReviewed && (
          <p
            role="note"
            className="mt-6 max-w-3xl rounded-xl border p-4 text-sm leading-relaxed text-zinc-300"
            style={{ borderColor: `${color}40`, background: `${color}0d` }}
          >
            Version en cours de vérification avant la publication du jeu sur les
            stores.
          </p>
        )}

        <Block title="Éditeur">
          <p>
            Je Coinche ! est édité par Randy Code. Pour toute question relative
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
            Je Coinche ! est un jeu en ligne : pour réunir quatre joueurs, il
            échange des données avec un serveur. Il ne contient ni publicité, ni
            outil d&apos;analyse, ni traceur publicitaire, et ne propose aucun
            achat intégré dans cette version. Vous pouvez jouer sans fournir
            d&apos;adresse email.
          </p>
        </Block>

        <Block title="Données traitées">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-white">
                Profil de joueur invité.
              </strong>{" "}
              Au premier lancement, un joueur invité est créé automatiquement,
              avec un pseudonyme aléatoire et un avatar que vous pouvez
              modifier. Un secret de session est conservé de façon sécurisée sur
              votre appareil pour vous reconnecter.
            </li>
            <li>
              <strong className="font-medium text-white">
                Adresse email (facultative).
              </strong>{" "}
              Elle n&apos;est demandée que si vous choisissez « Sauvegarder ma
              progression ». Un code à usage unique vous est alors envoyé par
              email. Votre profil et vos statistiques sont conservés lorsque
              vous passez d&apos;invité à compte.
            </li>
            <li>
              <strong className="font-medium text-white">
                Parties et statistiques.
              </strong>{" "}
              Résultats, contrats et scores de vos parties.
            </li>
            <li>
              <strong className="font-medium text-white">
                Messages et réactions.
              </strong>{" "}
              Les réactions et messages prédéfinis échangés à la table, de
              courte durée. Le jeu n&apos;a pas de chat libre.
            </li>
            <li>
              <strong className="font-medium text-white">
                Présence et journal de partie.
              </strong>{" "}
              Votre présence dans un salon ou une partie, et les actions de jeu
              nécessaires au bon déroulement de la partie.
            </li>
          </ul>
          <p>
            Ces données servent uniquement à faire fonctionner le jeu : les
            salons, les parties, votre profil et vos statistiques.
          </p>
        </Block>

        <Block title="Durées de conservation">
          <ul className="list-disc space-y-2 pl-5">
            <li>Journal des actions d&apos;une partie : environ 24 heures.</li>
            <li>Salons vides : 30 minutes.</li>
            <li>Parties suspendues : jusqu&apos;à 7 jours.</li>
            <li>
              Résultats : conservés sous forme d&apos;historique agrégé, sans la
              séquence des cartes, tant que votre profil existe. À la
              suppression de votre compte, ils sont anonymisés (voir{" "}
              <Link
                href="/games/je-coinche/delete-account"
                className="underline underline-offset-2 hover:text-white"
              >
                suppression du compte
              </Link>
              ).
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
              <strong className="font-medium text-white">Better Auth</strong> :
              gestion de l&apos;identité et des comptes, exécutée au sein de
              Convex.
            </li>
            <li>
              <strong className="font-medium text-white">Resend</strong> : envoi
              des emails transactionnels (code de connexion), uniquement si vous
              créez un compte.
            </li>
            <li>
              <strong className="font-medium text-white">Google Play</strong> :
              distribution de l&apos;application. Le magasin peut collecter des
              informations techniques (installations, rapports de plantage)
              selon sa propre politique de confidentialité ; nous n&apos;y avons
              accès que sous forme agrégée, via la console développeur.
            </li>
          </ul>
          <p>
            Ces prestataires peuvent traiter des données en dehors de
            l&apos;Union européenne, notamment aux États-Unis, dans le cadre des
            garanties prévues par le RGPD.
          </p>
        </Block>

        <Block title="Sauvegarde Android">
          <p>
            Le jeu désactive la sauvegarde Android : vos données ne sont pas
            copiées dans votre compte Google. Le profil invité est lié à cet
            appareil ; pour le retrouver sur un autre téléphone, utilisez «
            Sauvegarder ma progression » avec votre adresse email.
          </p>
        </Block>

        <Block title="Autorisations">
          <p>
            Le jeu utilise la connexion Internet pour jouer en ligne,
            l&apos;état du réseau pour détecter une déconnexion, la vibration
            pour le retour haptique et le réglage audio de l&apos;appareil pour
            les sons. Il n&apos;utilise ni la caméra, ni le micro, ni la
            localisation, ni les contacts, ni le stockage partagé de votre
            appareil.
          </p>
        </Block>

        <Block title="Vos droits">
          <p>
            Vous pouvez à tout moment supprimer votre compte depuis
            l&apos;application, ou demander l&apos;accès, la rectification ou la
            suppression de vos données en écrivant à{" "}
            <a
              href="mailto:support@randy-code.dev"
              className="underline underline-offset-2 hover:text-white"
            >
              support@randy-code.dev
            </a>
            . La procédure détaillée est décrite sur la page{" "}
            <Link
              href="/games/je-coinche/delete-account"
              className="underline underline-offset-2 hover:text-white"
            >
              Supprimer mon compte
            </Link>
            .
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
