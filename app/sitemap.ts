import { getLastModified, posts } from "@/lib/blog";
import { games } from "@/lib/games";
import { projects } from "@/lib/projects";
import type { MetadataRoute } from "next";

const BASE_URL = "https://randy-code.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/lab`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/games`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy/nativeprobe`,
      lastModified: new Date(),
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
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const gameRoutes: MetadataRoute.Sitemap = games.flatMap((game) => [
    {
      url: `${BASE_URL}/games/${game.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...(game.privacyReviewed
      ? [
          {
            url: `${BASE_URL}/games/${game.slug}/privacy`,
            lastModified: new Date(),
            changeFrequency: "yearly" as const,
            priority: 0.4,
          },
        ]
      : []),
  ]);

  const infralensRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools/infralens`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/tools/infralens/compare`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/tools/infralens/docs`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/tools/infralens/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const cronBuilderRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools/cron-builder`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const apiStudioRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools/api-studio`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const jsonStudioRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools/json-studio`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const metalensRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools/metalens`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  return [
    ...staticRoutes,
    ...articleRoutes,
    ...projectRoutes,
    ...gameRoutes,
    ...infralensRoutes,
    ...apiStudioRoutes,
    ...cronBuilderRoutes,
    ...jsonStudioRoutes,
    ...metalensRoutes,
  ];
}
