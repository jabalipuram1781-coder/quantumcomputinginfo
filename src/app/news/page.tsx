import { Suspense } from "react";
import { getAllPosts } from "@/lib/content";
import { PaginatedArticleGrid } from "@/components/blog/PaginatedArticleGrid";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Quantum Computing News | QuantumComputingInfo",
  description: "Stay up to date with the latest news, announcements, and events in the quantum computing industry.",
  path: "/news",
});

const POSTS_PER_PAGE = 12;

export default async function NewsPage() {
  const posts = await getAllPosts();
  const newsPosts = posts.filter((p) => p.category === "news");

  const breadcrumbItems = [{ label: "News", href: "/news" }];

  return (
    <div className="min-h-screen bg-background py-12 text-foreground">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Quantum Computing News</h1>
          <p className="mt-2 text-muted-foreground">
            Latest industry updates, processor announcements, and market shifts from IBM, Google, Rigetti, and other global quantum leaders.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-20 text-center text-muted-foreground">Loading news...</div>
          }
        >
          <PaginatedArticleGrid
            posts={newsPosts}
            postsPerPage={POSTS_PER_PAGE}
            basePath="/news"
            emptyMessage="No news articles found."
            variant="news"
          />
        </Suspense>
      </div>
    </div>
  );
}
