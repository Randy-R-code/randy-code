import { PlayStoreIcon } from "@/components/play-store-icon";
import { ProjectLogo } from "@/components/project-logo";
import { brand } from "@/lib/brand";
import type { Game } from "@/lib/games";
import { Check, Gamepad2 } from "lucide-react";
import Link from "next/link";

const color = brand.colors.violet[400];

export function FeaturedGameCard({ game }: { game: Game }) {
  const highlights = [
    `${game.worlds} mondes`,
    `${(game.worlds ?? 0) * (game.levelsPerWorld ?? 0)} niveaux`,
    "Français et anglais",
    "Sur Google Play",
  ];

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
          <ProjectLogo logo={game.symbol} size={56} color={color} />
          <div>
            <h3 className="text-2xl font-bold text-white">{game.name}</h3>
            <p
              className="text-[10px] font-semibold uppercase tracking-wider"
              style={{ color }}
            >
              {game.genre.fr}
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
          {game.summary.fr}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={`/games/${game.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-85"
            style={{ backgroundColor: color }}
          >
            <Gamepad2 size={15} aria-hidden="true" />
            Découvrir le jeu
          </Link>
          {game.stores.googlePlay && (
            <a
              href={game.stores.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
            >
              <PlayStoreIcon size={12} />
              Google Play
            </a>
          )}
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
