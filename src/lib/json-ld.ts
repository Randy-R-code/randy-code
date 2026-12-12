import type { BlogPost } from "./blog";
import { getCategoryLabel } from "./blog-meta";
import type { Game } from "./games";
import type { Project } from "./projects";

const PERSON_ID = "https://randy-code.dev/#person";
const ORGANIZATION_ID = "https://randy-code.dev/#organization";

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Randy Rimbault",
    jobTitle: "Développeur fullstack TypeScript",
    url: "https://randy-code.dev",
    description:
      "Développeur fullstack TypeScript. Sites vitrines, applications SaaS, SEO local.",
    knowsAbout: [
      "TypeScript",
      "Next.js",
      "SEO local",
      "SaaS",
      "Développement web",
      "React",
      "Prisma",
    ],
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Randy Code",
    url: "https://randy-code.dev",
    description:
      "Développeur fullstack TypeScript. Sites vitrines, applications SaaS, SEO local.",
    logo: "https://randy-code.dev/brand/logo-symbol.png",
    founder: {
      "@type": "Person",
      name: "Randy Rimbault",
      url: "https://randy-code.dev",
    },
    sameAs: ["https://github.com/Randy-R-code"],
  };
}

export function buildArticleSchema(post: BlogPost) {
  const url = `https://randy-code.dev/articles/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    inLanguage: "fr-FR",
    articleSection: getCategoryLabel(post.category),
    keywords: post.tags.join(", "),
    ...(post.coverImage && {
      image: `https://randy-code.dev${post.coverImage}`,
    }),
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
  };
}

export function buildBreadcrumbSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Accueil", url: "https://randy-code.dev" },
      { name: "Articles", url: "https://randy-code.dev/articles" },
      {
        name: post.title,
        url: `https://randy-code.dev/articles/${post.slug}`,
      },
    ].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildSoftwareApplicationSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.tagline,
    url:
      project.projectUrl ?? `https://randy-code.dev/projects/${project.slug}`,
    applicationCategory:
      project.type === "tool" ? "DeveloperApplication" : "WebApplication",
    ...(project.playStoreUrl && { downloadUrl: project.playStoreUrl }),
    author: {
      "@type": "Person",
      name: "Randy Rimbault",
      url: "https://randy-code.dev",
    },
  };
}

export function buildVideoGameSchema(game: Game) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.name,
    description: game.summary.fr,
    url: `https://randy-code.dev/games/${game.slug}`,
    image: `https://randy-code.dev/games/${game.slug}/opengraph-image`,
    genre: game.genre.en,
    inLanguage: game.languages,
    ...(game.stores.googlePlay && { downloadUrl: game.stores.googlePlay }),
    author: {
      "@type": "Organization",
      name: "Randy Code",
      url: "https://randy-code.dev",
    },
  };
}
