export interface Localized {
  fr: string;
  en?: string;
}

export interface Game {
  slug: string;
  name: string;
  status: "available" | "coming-soon";
  languages: ("fr" | "en")[];
  tagline: Localized;
  summary: Localized;
  genre: Localized;
  worlds?: number;
  levelsPerWorld?: number;
  symbol: { src: string; alt: string };
  technologies: string[];
  banner: { src: string; width: number; height: number };
  screenshots: {
    file: string;
    caption: Localized;
    width?: number;
    height?: number;
  }[];
  stores: { googlePlay?: string; appStore?: string };
  privacyReviewed: boolean;
  articleSlug?: string;
}

export const games: Game[] = [
  {
    slug: "as-it-should-be",
    name: "As It Should Be",
    status: "available",
    languages: ["fr", "en"],
    tagline: {
      fr: "Placer les pièces, lancer la réaction.",
      en: "Place the parts, run the reaction.",
    },
    summary: {
      fr: "Un puzzle tactile de logique et de trajectoires : on prépare une réaction en chaîne, puis on regarde la machine se dérouler.",
      en: "A tactile logic and trajectory puzzle: set up a chain reaction, then watch the machine play out.",
    },
    genre: { fr: "Puzzle de logique", en: "Logic puzzle" },
    worlds: 8,
    levelsPerWorld: 25,
    symbol: { src: "/games/as-it-should-be/icon.png", alt: "" },
    technologies: ["React Native", "Expo", "TypeScript"],
    banner: {
      src: "/games/as-it-should-be/banner.jpg",
      width: 1933,
      height: 813,
    },
    screenshots: [
      {
        file: "01-gameplay.webp",
        caption: { fr: "Chaque pièce compte.", en: "Every piece matters." },
      },
      {
        file: "02-place-pieces.webp",
        caption: {
          fr: "Observez. Placez. Résolvez.",
          en: "Observe. Place. Solve.",
        },
      },
      {
        file: "03-timing.webp",
        caption: {
          fr: "Le timing change tout.",
          en: "Timing changes everything.",
        },
      },
      {
        file: "04-synchronization.webp",
        caption: {
          fr: "Tout doit s'aligner.",
          en: "Everything must align.",
        },
      },
      {
        file: "05-gates.webp",
        caption: {
          fr: "Déclenchez la bonne réaction.",
          en: "Trigger the right reaction.",
        },
      },
      {
        file: "06-worlds.webp",
        caption: { fr: "8 mondes à explorer.", en: "8 worlds to explore." },
      },
      {
        file: "07-expert.webp",
        caption: {
          fr: "Repoussez votre logique.",
          en: "Push your logic further.",
        },
      },
      {
        file: "08-victory.webp",
        caption: {
          fr: "La satisfaction du déclic.",
          en: "The satisfaction of solving.",
        },
      },
    ],
    stores: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.randycode.asitshouldbe",
    },
    privacyReviewed: true,
    articleSlug: "separer-moteur-jeu-interface",
  },
  {
    slug: "je-coinche",
    name: "Je Coinche !",
    status: "coming-soon",
    languages: ["fr"],
    tagline: { fr: "La coinche entre amis, où que vous soyez." },
    summary: {
      fr: "La belote coinchée en ligne : quatre joueurs, deux équipes, un salon privé accessible par un code. Sans inscription obligatoire, sans publicité.",
    },
    genre: { fr: "Jeu de cartes multijoueur" },
    symbol: { src: "/games/je-coinche/icon.png", alt: "" },
    technologies: ["React Native", "Expo", "Convex", "TypeScript"],
    banner: {
      src: "/games/je-coinche/banner.jpg",
      width: 1933,
      height: 813,
    },
    screenshots: [
      {
        file: "01-game.webp",
        caption: { fr: "La coinche entre amis, comme au bistrot" },
        width: 1280,
        height: 720,
      },
      {
        file: "02-bidding.webp",
        caption: { fr: "Annonce, coinche, surcoinche !" },
        width: 1280,
        height: 720,
      },
      {
        file: "03-reactions.webp",
        caption: { fr: "Chambre tes adversaires en direct" },
        width: 1280,
        height: 720,
      },
      {
        file: "04-lobby.webp",
        caption: { fr: "Un code, 4 joueurs, c'est parti !" },
        width: 1280,
        height: 720,
      },
      {
        file: "05-end-of-hand.webp",
        caption: { fr: "Les points comptés pour toi" },
        width: 1280,
        height: 720,
      },
      {
        file: "06-victory.webp",
        caption: { fr: "Savoure la victoire" },
        width: 1280,
        height: 720,
      },
      {
        file: "07-statistics.webp",
        caption: { fr: "Suis tes progrès" },
        width: 1280,
        height: 720,
      },
      {
        file: "08-home.webp",
        caption: { fr: "Lance une partie en un instant" },
        width: 1280,
        height: 720,
      },
    ],
    stores: {},
    privacyReviewed: true,
    articleSlug: "separer-moteur-jeu-interface",
  },
  {
    slug: "dual-mystery",
    name: "Dual Mystery",
    status: "available",
    languages: ["fr"],
    tagline: {
      fr: "Deux équipes. Deux perspectives. Une seule vérité.",
    },
    summary: {
      fr: "Un jeu d'enquête familial à jouer sur deux téléphones : deux équipes, des indices privés, des mini-défis et une accusation finale. Gratuit, sans compte, dans le navigateur.",
    },
    genre: { fr: "Jeu d'enquête familial", en: "Family mystery game" },
    symbol: { src: "/games/dual-mystery/icon.png", alt: "" },
    technologies: ["TanStack Start", "Convex", "TypeScript"],
    banner: {
      src: "/games/dual-mystery/banner.jpg",
      width: 1933,
      height: 813,
    },
    screenshots: [],
    stores: {},
    privacyReviewed: true,
  },
];

export function getGame(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function gameStatusLabel(status: Game["status"]): Localized {
  const labels: Record<Game["status"], Localized> = {
    available: { fr: "Disponible", en: "Available" },
    "coming-soon": { fr: "Bientôt disponible", en: "Coming soon" },
  };
  return labels[status];
}
