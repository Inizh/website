import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/types";
import { blogData, getAuthorById, getBlogCategoryLabel } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const author = getAuthorById(post.authorId);
  const category = getBlogCategoryLabel(blogData.categories, post.category);
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
    >
      <Card className="h-full overflow-hidden">
        <div className="relative aspect-video overflow-hidden bg-canvas-soft">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 380px"
          />
        </div>
        <CardContent className="flex h-full flex-col">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="outline">{category}</Badge>
            <span className="type-caption text-body">{formatDate(post.publishedAt)}</span>
          </div>
          <h3 className="type-title-md text-ink">{post.title}</h3>
          <p className="type-body-sm mt-2 flex-1 text-body">{post.excerpt}</p>
          {author && (
            <p className="type-caption mt-4 text-body">
              {author.name}
              <span aria-hidden="true"> · </span>
              {post.readingTimeMinutes} min read
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
