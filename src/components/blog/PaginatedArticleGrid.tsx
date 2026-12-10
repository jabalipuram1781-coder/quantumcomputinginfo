"use client";

import { useSearchParams } from "next/navigation";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { NewsCard } from "@/components/blog/NewsCard";
import { Pagination } from "@/components/blog/Pagination";
import type { Article } from "@/lib/content";

interface PaginatedArticleGridProps {
  posts: Article[];
  postsPerPage: number;
  basePath: string;
  emptyMessage: string;
  variant?: "grid" | "news";
}

export function PaginatedArticleGrid({
  posts,
  postsPerPage,
  basePath,
  emptyMessage,
  variant = "grid",
}: PaginatedArticleGridProps) {
  const searchParams = useSearchParams();
  const parsedPage = parseInt(searchParams.get("page") || "1", 10);
  const totalPages = Math.max(1, Math.ceil(posts.length / postsPerPage));
  const currentPage = Number.isNaN(parsedPage)
    ? 1
    : Math.min(Math.max(1, parsedPage), totalPages);

  const startIndex = (currentPage - 1) * postsPerPage;
  const paginatedPosts = posts.slice(startIndex, startIndex + postsPerPage);

  if (paginatedPosts.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      {variant === "news" ? (
        <div className="space-y-3">
          {paginatedPosts.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginatedPosts.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      <div className="mt-12 flex justify-center">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath={basePath}
        />
      </div>
    </>
  );
}
