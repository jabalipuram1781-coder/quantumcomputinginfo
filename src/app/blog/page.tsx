import { Suspense } from "react";
import { getAllPosts } from "@/lib/content";
import { BlogClient } from "@/components/blog/BlogClient";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Blog | QuantumComputingInfo",
  description: "Browse all articles, news, tutorials, and research breakthroughs on QuantumComputingInfo.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="min-h-screen bg-background py-12 text-foreground">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground sm:px-6 lg:px-8">
            Loading articles...
          </div>
        }
      >
        <BlogClient posts={posts} />
      </Suspense>
    </div>
  );
}
