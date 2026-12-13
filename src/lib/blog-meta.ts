export const categories = [
  { id: "web-development", label: "Développement web" },
  { id: "mobile-development", label: "Développement mobile" },
  { id: "backend-architecture", label: "Backend & Architecture" },
  { id: "security", label: "Sécurité" },
  { id: "artificial-intelligence", label: "Intelligence artificielle" },
  { id: "open-source-tooling", label: "Open source & Outillage" },
  { id: "game-development", label: "Développement de jeux" },
  { id: "product-entrepreneurship", label: "Produit & Entrepreneuriat" },
] as const;

export const formats = [
  { id: "technical", label: "Article technique" },
  { id: "experience", label: "Retour d'expérience" },
  { id: "tutorial", label: "Tutoriel" },
  { id: "guide", label: "Guide" },
  { id: "advice", label: "Conseil & Vulgarisation" },
] as const;

// Vocabulaire fermé : un nouveau tag doit d'abord être ajouté ici.
export const tagVocabulary = [
  "agents IA",
  "Android",
  "architecture",
  "CookieCheckup",
  "création de site web",
  "design produit",
  "design web",
  "développement web",
  "EAS",
  "Expo",
  "freelance",
  "Google Play",
  "IA",
  "InfraLens",
  "Liflow",
  "moteur de jeu",
  "Next.js",
  "Node.js",
  "open source",
  "outils développeur",
  "performance web",
  "prix",
  "React Native",
  "refactoring",
  "RepoCheckup",
  "SaaS",
  "sécurité",
  "SEO",
  "SSRF",
  "tests",
  "TypeScript",
  "workflow développeur",
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type FormatId = (typeof formats)[number]["id"];
export type Tag = (typeof tagVocabulary)[number];

export interface PostSeries {
  id: string;
  order: number;
}

export interface ArticleSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt?: string;
  category: CategoryId;
  format: FormatId;
  tags: Tag[];
  featured: boolean;
  coverImage?: string;
  readingTime: number;
}

export function getCategoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function getFormatLabel(id: FormatId): string {
  return formats.find((f) => f.id === id)?.label ?? id;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
