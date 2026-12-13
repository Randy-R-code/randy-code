import { getPost } from "@/lib/blog";
import { brand } from "@/lib/brand";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface GameArticleLinkProps {
  slug: string;
  color: string;
  readLabel: React.ReactNode;
}

export function GameArticleLink({
  slug,
  color,
  readLabel,
}: GameArticleLinkProps) {
  const post = getPost(slug);
  if (!post) return null;

  return (
    <Link
      href={`/articles/${post.slug}`}
      className="group flex flex-col gap-2 rounded-xl border p-6 transition-shadow duration-300 hover:shadow-xl"
      style={{ borderColor: `${color}30`, background: brand.colors.surface[2] }}
    >
      <span className="text-base font-semibold text-white">{post.title}</span>
      <span className="text-sm leading-relaxed text-zinc-400">
        {post.description}
      </span>
      <span
        className="mt-1 inline-flex w-fit items-center gap-1.5 text-xs font-medium"
        style={{ color }}
      >
        {readLabel}
        <ArrowRight
          size={12}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
