import { FeaturedGameCard } from "@/components/games/featured-game-card";
import { GameCard } from "@/components/games/game-card";
import { PageShell } from "@/components/layout/page-shell";
import { brand } from "@/lib/brand";
import { games } from "@/lib/games";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Games Arcade — Randy Code",
  description:
    "Les jeux mobiles de Randy Code : As It Should Be, un puzzle de logique disponible sur mobile, Je Coinche !, une belote coinchée multijoueur à venir, et Dual Mystery, un jeu d'enquête familial jouable dans le navigateur.",
  alternates: { canonical: "/games" },
};

const color = brand.colors.violet[400];
const [flagshipGame, ...otherGames] = games;

export default function GamesPage() {
  return (
    <PageShell
      label="Games Arcade"
      title="Jeux mobiles"
      tagline="Des jeux indépendants, pensés et développés de A à Z. Un puzzle disponible sur mobile, une belote en ligne qui arrive bientôt et un jeu d'enquête jouable dans le navigateur."
      color={color}
      icon="gamepad"
    >
      <FeaturedGameCard game={flagshipGame} />
      <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
        {otherGames.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
    </PageShell>
  );
}
