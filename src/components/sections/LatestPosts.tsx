import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLatestPosts } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PostCard } from "@/components/blog/PostCard";

export function LatestPosts() {
  const posts = getLatestPosts(3);
  if (posts.length === 0) return null;
  return (
    <Section>
      <Container>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="type-display-lg text-ink">Latest from the blog</h2>
            <p className="type-body mt-2 text-body">Notes on IoT, software, and game development.</p>
          </div>
          <Link
            href="/blog"
            className="type-button hidden items-center gap-1 text-ink hover:underline hover:underline-offset-4 sm:inline-flex"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
