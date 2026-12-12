import { getLastModified, posts } from "@/lib/blog";
import { games } from "@/lib/games";
import { projects } from "@/lib/projects";
import { tools } from "@/lib/tools";
import type { MetadataRoute } from "next";

const BASE_URL = "https://randy-code.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/tools`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/lab`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/games`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy/nativeprobe`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/articles`,
      lastModified: new Date(
        posts.map(getLastModified).sort().at(-1) ?? new Date(),
      ),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/articles/${post.slug}`,
    lastModified: new Date(getLastModified(post)),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const gameRoutes: MetadataRoute.Sitemap = games.flatMap((game) => [
    {
      url: `${BASE_URL}/games/${game.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...(game.privacyReviewed
      ? [
          {
            url: `${BASE_URL}/games/${game.slug}/privacy`,
            changeFrequency: "yearly" as const,
            priority: 0.4,
          },
        ]
      : []),
  ]);

  const infralensRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools/infralens/compare`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/tools/infralens/docs`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/tools/infralens/privacy`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const toolRoutes: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${BASE_URL}${tool.href}`,
    changeFrequency: "monthly",
    priority: tool.slug === "infralens" ? 0.7 : 0.6,
  }));

  return [
    ...staticRoutes,
    ...articleRoutes,
    ...projectRoutes,
    ...gameRoutes,
    ...toolRoutes,
    ...infralensRoutes,
  ];
}
