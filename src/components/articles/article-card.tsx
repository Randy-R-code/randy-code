import {
  type ArticleSummary,
  formatDate,
  getCategoryLabel,
  getFormatLabel,
} from "@/lib/blog-meta";
import { brand } from "@/lib/brand";
import { BookOpen, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  post: ArticleSummary;
  priority?: boolean;
}

export function ArticleCard({ post, priority = false }: ArticleCardProps) {
  return (
    <Link href={`/articles/${post.slug}`} className="group">
      <article
        className="flex h-full flex-col overflow-hidden rounded-xl border transition-shadow duration-300 group-hover:shadow-xl"
        style={{
          borderColor: `${brand.colors.blue[400]}18`,
          background: brand.colors.surface[2],
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-800">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={priority}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ background: brand.colors.surface[1] }}
            >
              <BookOpen
                size={32}
                style={{ color: brand.colors.blue[400] }}
                className="opacity-30"
              />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <p
            className="text-[10px] font-medium uppercase tracking-widest"
            style={{ color: brand.colors.blue[400] }}
          >
            {getCategoryLabel(post.category)} · {getFormatLabel(post.format)}
          </p>

          <h2 className="text-sm font-semibold leading-snug text-white transition-colors group-hover:text-blue-300">
            {post.title}
          </h2>

          <p className="flex-1 text-xs leading-relaxed text-zinc-400">
            {post.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md px-2 py-0.5 text-[10px] font-medium"
                style={{
                  backgroundColor: `${brand.colors.blue[400]}18`,
                  color: brand.colors.blue[400],
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 text-[11px] text-zinc-400">
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock size={10} />
              {post.readingTime} min
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
