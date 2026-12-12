import { ArticlesBrowser } from "@/components/articles/articles-browser";
import { PageShell } from "@/components/layout/page-shell";
import { posts, toSummary } from "@/lib/blog";
import { brand } from "@/lib/brand";
import type { Metadata } from "next";

const description =
  "Articles sur le développement web et mobile, la sécurité, l'IA et la création de produits : retours d'expérience, guides et conseils de Randy Rimbault.";

export const metadata: Metadata = {
  title: "Knowledge Base — Randy Code",
  description,
  alternates: { canonical: "/articles" },
};

export default function BlogPage() {
  return (
    <PageShell
      label="Knowledge Base"
      title="Articles & ressources"
      tagline="Développement web et mobile, sécurité, IA et produit — des retours d'expérience concrets, nourris par des produits réels."
      color={brand.colors.blue[400]}
      icon="bookOpen"
    >
      <ArticlesBrowser posts={posts.map(toSummary)} />
    </PageShell>
  );
}
