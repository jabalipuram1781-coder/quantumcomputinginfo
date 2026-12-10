"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categories } from "@/lib/constants";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Pagination } from "@/components/blog/Pagination";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import type { Article } from "@/lib/content";

const POSTS_PER_PAGE = 9;

interface BlogClientProps {
  posts: Article[];
}

export function BlogClient({ posts }: BlogClientProps) {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category") || "";
  const selectedTag = searchParams.get("tag") || "";

  let filteredPosts = posts;
  if (selectedCategory) {
    filteredPosts = filteredPosts.filter((p) => p.category === selectedCategory);
  }
  if (selectedTag) {
    filteredPosts = filteredPosts.filter((p) => p.tags.includes(selectedTag));
  }

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const parsedPage = parseInt(searchParams.get("page") || "1", 10);
  const currentPage = Number.isNaN(parsedPage)
    ? 1
    : Math.min(Math.max(1, parsedPage), totalPages);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const breadcrumbItems = [{ label: "Blog", href: "/blog" }];
  if (selectedCategory) {
    const catObj = categories.find((c) => c.slug === selectedCategory);
    breadcrumbItems.push({
      label: catObj ? catObj.name : selectedCategory,
      href: `/blog?category=${selectedCategory}`,
    });
  }
  if (selectedTag) {
    breadcrumbItems.push({
      label: `Tag: ${selectedTag}`,
      href: `/blog?tag=${selectedTag}`,
    });
  }

  const activeCategoryObj = selectedCategory
    ? categories.find((c) => c.slug === selectedCategory)
    : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {selectedCategory
            ? activeCategoryObj?.name
            : selectedTag
            ? `Articles Tagged "${selectedTag}"`
            : "All Articles"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {selectedCategory
            ? activeCategoryObj?.description
            : "Deep dive into the latest in quantum computing, from basics to career pathways."}
        </p>
      </div>

      {/* Category Filters */}
      <div className="mb-12 flex flex-wrap gap-2 border-b border-border pb-6">
        <Link href="/blog">
          <span
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              !selectedCategory
                ? "bg-violet-600 text-white"
                : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            All Categories
          </span>
        </Link>
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/blog?category=${cat.slug}`}>
            <span
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                selectedCategory === cat.slug
                  ? "bg-violet-600 text-white"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
              style={{
                borderLeft: selectedCategory === cat.slug ? `2px solid ${cat.color}` : "none",
              }}
            >
              {cat.name}
            </span>
          </Link>
        ))}
      </div>

      {/* Article Grid */}
      {paginatedPosts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedPosts.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath={
                selectedCategory
                  ? `/blog?category=${selectedCategory}`
                  : selectedTag
                  ? `/blog?tag=${selectedTag}`
                  : "/blog"
              }
            />
          </div>
        </>
      ) : (
        <div className="py-20 text-center">
          <p className="text-lg text-muted-foreground">No articles found matching the criteria.</p>
          <Link
            href="/blog"
            className="mt-4 inline-block text-sm font-medium text-violet-500 dark:text-violet-400 hover:underline"
          >
            Clear filters and view all
          </Link>
        </div>
      )}
    </div>
  );
}
