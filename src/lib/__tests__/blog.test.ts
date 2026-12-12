import { describe, expect, it } from "vitest";
import {
  getPost,
  getRelatedPosts,
  getSeriesPosts,
  posts,
  toSummary,
  withHeadingIds,
} from "../blog";
import { categories, formatDate, formats, tagVocabulary } from "../blog-meta";

describe("posts", () => {
  it("is not empty", () => {
    expect(posts.length).toBeGreaterThan(0);
  });

  it("is sorted by date descending", () => {
    for (let i = 1; i < posts.length; i++) {
      expect(new Date(posts[i - 1].date) >= new Date(posts[i].date)).toBe(true);
    }
  });

  it("each post has required fields and a computed reading time", () => {
    for (const post of posts) {
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.readingTime).toBeGreaterThan(0);
    }
  });

  it("has unique slugs", () => {
    const slugs = posts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("classification", () => {
  it("uses known category and format identifiers", () => {
    const categoryIds = categories.map((c) => c.id);
    const formatIds = formats.map((f) => f.id);
    for (const post of posts) {
      expect(categoryIds).toContain(post.category);
      expect(formatIds).toContain(post.format);
    }
  });

  it("has 3 to 6 unique tags from the controlled vocabulary", () => {
    for (const post of posts) {
      expect(post.tags.length).toBeGreaterThanOrEqual(3);
      expect(post.tags.length).toBeLessThanOrEqual(6);
      expect(new Set(post.tags).size).toBe(post.tags.length);
      for (const tag of post.tags) expect(tagVocabulary).toContain(tag);
    }
  });

  it("keeps the tag vocabulary free of case-insensitive duplicates", () => {
    const lowered = tagVocabulary.map((t) => t.toLowerCase());
    expect(new Set(lowered).size).toBe(lowered.length);
  });
});

describe("dates", () => {
  it("never dates an update before the original publication", () => {
    for (const post of posts) {
      if (post.updatedAt) {
        expect(post.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(post.updatedAt >= post.date).toBe(true);
      }
    }
  });
});

describe("relations", () => {
  it("only references existing, distinct articles, three at most", () => {
    const slugs = new Set(posts.map((p) => p.slug));
    for (const post of posts) {
      const related = post.relatedArticles ?? [];
      expect(related.length).toBeLessThanOrEqual(3);
      expect(new Set(related).size).toBe(related.length);
      for (const slug of related) {
        expect(slugs.has(slug)).toBe(true);
        expect(slug).not.toBe(post.slug);
      }
      expect(getRelatedPosts(post).length).toBe(related.length);
    }
  });

  it("gives every series position a unique order", () => {
    const seen = new Set<string>();
    for (const post of posts) {
      if (!post.series) continue;
      const key = `${post.series.id}:${post.series.order}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);
      expect(getSeriesPosts(post)).toContain(post);
    }
  });
});

describe("toSummary", () => {
  it("drops the HTML body before the list is sent to the client", () => {
    expect(toSummary(posts[0])).not.toHaveProperty("content");
  });
});

describe("withHeadingIds", () => {
  it("adds unique anchors to h2/h3 and builds the matching toc", () => {
    const { html, toc } = withHeadingIds(
      "<h2>Un titre éclairé</h2><p>x</p><h3>Un titre éclairé</h3><h2>Autre <em>chose</em></h2>",
    );
    expect(toc).toEqual([
      { id: "un-titre-eclaire", text: "Un titre éclairé", level: 2 },
      { id: "un-titre-eclaire-2", text: "Un titre éclairé", level: 3 },
      { id: "autre-chose", text: "Autre chose", level: 2 },
    ]);
    expect(html).toContain('<h2 id="un-titre-eclaire">');
    expect(html).toContain('<h2 id="autre-chose">Autre <em>chose</em></h2>');
  });
});

describe("getPost", () => {
  it("returns a post for a valid slug", () => {
    const post = getPost("liflow-refonte-souvenirs-familiaux");
    expect(post).toBeDefined();
    expect(post?.slug).toBe("liflow-refonte-souvenirs-familiaux");
  });

  it("serves the renamed pricing article under its durable slug only", () => {
    expect(getPost("combien-coute-un-site-web")).toBeDefined();
    expect(getPost("prix-site-web-2026")).toBeUndefined();
  });

  it("returns undefined for an unknown slug", () => {
    expect(getPost("does-not-exist")).toBeUndefined();
  });
});

describe("formatDate", () => {
  it("formats an ISO date in French", () => {
    expect(formatDate("2026-05-16")).toBe("16 mai 2026");
  });
});
