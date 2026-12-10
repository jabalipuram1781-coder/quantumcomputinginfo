import { Suspense } from "react";
import { getAllPosts } from "@/lib/content";
import { PaginatedArticleGrid } from "@/components/blog/PaginatedArticleGrid";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Quantum Computing Careers | QuantumComputingInfo",
  description: "Find career advice, skills checklists, interview tips, and job roles in the quantum computing market.",
  path: "/careers",
});

const POSTS_PER_PAGE = 9;

export default async function CareersPage() {
  const posts = await getAllPosts();
  const careerPosts = posts.filter((p) => p.category === "careers");

  const breadcrumbItems = [{ label: "Careers", href: "/careers" }];

  return (
    <div className="min-h-screen bg-background py-12 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Quantum Computing Careers</h1>
          <p className="mt-2 text-muted-foreground">
            Learn what skills you need, what roles exist (from scientist to software developer), and how to land a job in quantum.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-20 text-center text-muted-foreground">Loading articles...</div>
          }
        >
          <PaginatedArticleGrid
            posts={careerPosts}
            postsPerPage={POSTS_PER_PAGE}
            basePath="/careers"
            emptyMessage="No career articles found."
          />
        </Suspense>
      </div>
    </div>
  );
}
