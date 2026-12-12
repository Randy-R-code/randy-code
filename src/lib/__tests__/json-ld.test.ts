import { describe, expect, it } from "vitest";
import { type BlogPost, posts } from "../blog";
import { games } from "../games";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPersonSchema,
  buildSoftwareApplicationSchema,
  buildVideoGameSchema,
} from "../json-ld";
import { projects } from "../projects";

describe("buildPersonSchema", () => {
  it("returns a valid schema.org Person", () => {
    const schema = buildPersonSchema();
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("Person");
    expect(schema.name).toBe("Randy Rimbault");
    expect(schema.url).toBe("https://randy-code.dev");
    expect(schema.knowsAbout.length).toBeGreaterThan(0);
  });
});

describe("buildArticleSchema", () => {
  const post: BlogPost = {
    slug: "un-article-de-test",
    title: 'Un titre avec des "guillemets" & un <tag>',
    description: "Une description de test.",
    date: "2026-01-01",
    updatedAt: "2026-02-01",
    category: "security",
    format: "technical",
    tags: ["SEO"],
    coverImage: "/blog/test.jpg",
    readingTime: 3,
    content: "<p>Contenu</p>",
  };

  it("returns a valid schema.org BlogPosting derived from the post", () => {
    const schema = buildArticleSchema(post);
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("BlogPosting");
    expect(schema.headline).toBe(post.title);
    expect(schema.datePublished).toBe(post.date);
    expect(schema.dateModified).toBe("2026-02-01");
    expect(schema.articleSection).toBe("Sécurité");
    expect(schema.image).toBe("https://randy-code.dev/blog/test.jpg");
    expect(schema.url).toBe(`https://randy-code.dev/articles/${post.slug}`);
    expect(schema.author["@id"]).toBe(buildPersonSchema()["@id"]);
  });

  it("falls back to the publication date and omits the image when absent", () => {
    const schema = buildArticleSchema({
      ...post,
      updatedAt: undefined,
      coverImage: undefined,
    });
    expect(schema.dateModified).toBe(post.date);
    expect(schema).not.toHaveProperty("image");
  });

  it("round-trips through JSON.stringify without breaking on special characters", () => {
    const schema = buildArticleSchema(post);
    const parsed = JSON.parse(JSON.stringify(schema));
    expect(parsed.headline).toBe(post.title);
  });
});

describe("buildBreadcrumbSchema", () => {
  it("lists home, articles and the post with ordered positions", () => {
    const post = posts[0];
    const schema = buildBreadcrumbSchema(post);
    expect(schema["@type"]).toBe("BreadcrumbList");
    expect(schema.itemListElement.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(schema.itemListElement[2].item).toBe(
      `https://randy-code.dev/articles/${post.slug}`,
    );
  });
});

describe("buildVideoGameSchema", () => {
  it("links the store listing without rating or price claims", () => {
    const schema = buildVideoGameSchema(games[0]);
    expect(schema["@type"]).toBe("VideoGame");
    expect(schema.url).toBe(`https://randy-code.dev/games/${games[0].slug}`);
    expect(schema.downloadUrl).toBe(games[0].stores.googlePlay);
    expect(schema).not.toHaveProperty("offers");
    expect(schema).not.toHaveProperty("aggregateRating");
  });

  it("declares only French and no download link for the unreleased FR-only game", () => {
    const game = games.find((g) => g.slug === "je-coinche");
    if (!game) throw new Error("fixture game missing");
    const schema = buildVideoGameSchema(game);
    expect(schema.inLanguage).toEqual(["fr"]);
    expect(schema).not.toHaveProperty("downloadUrl");
  });
});

describe("buildSoftwareApplicationSchema", () => {
  it("exposes the Google Play listing as downloadUrl when there is one", () => {
    const flonexa = projects.find((p) => p.slug === "flonexa");
    const liflow = projects.find((p) => p.slug === "liflow");
    if (!flonexa || !liflow) throw new Error("fixture projects missing");
    expect(buildSoftwareApplicationSchema(flonexa).downloadUrl).toBe(
      flonexa.playStoreUrl,
    );
    expect(buildSoftwareApplicationSchema(liflow)).not.toHaveProperty(
      "downloadUrl",
    );
  });
});
