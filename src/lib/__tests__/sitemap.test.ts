import { describe, expect, it } from "vitest";
import sitemap from "../../../app/sitemap";
import { getLastModified, posts } from "../blog";
import { tools } from "../tools";

const entries = sitemap();
const byUrl = new Map(entries.map((e) => [e.url, e]));

describe("sitemap", () => {
  it("has unique URLs", () => {
    expect(byUrl.size).toBe(entries.length);
  });

  it("dates articles by their last real update", () => {
    for (const post of posts) {
      const entry = byUrl.get(`https://randy-code.dev/articles/${post.slug}`);
      expect(entry?.lastModified).toEqual(new Date(getLastModified(post)));
    }
  });

  it("lists every tool page from the tools registry", () => {
    for (const tool of tools) {
      expect(byUrl.has(`https://randy-code.dev${tool.href}`)).toBe(true);
    }
  });

  it("only carries lastModified where a real date exists", () => {
    const dated = entries.filter((e) => e.lastModified !== undefined);
    const articleUrls = new Set([
      "https://randy-code.dev/articles",
      ...posts.map((p) => `https://randy-code.dev/articles/${p.slug}`),
    ]);
    for (const entry of dated) expect(articleUrls.has(entry.url)).toBe(true);
  });
});
