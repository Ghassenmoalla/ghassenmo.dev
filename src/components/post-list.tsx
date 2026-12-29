import Link from "next/link";
import type { Blog } from "contentlayer/generated";
import { formatDate } from "@/lib/utils";

export function PostList({
  posts,
  heading: Heading = "h3",
}: {
  posts: Blog[];
  heading?: "h2" | "h3";
}) {
  const sorted = [...posts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  return (
    <ul className="divide-y">
      {sorted.map((post) => (
        <li key={post.slug} className="py-7 first:pt-0 last:pb-0">
          <Heading className="text-xl font-bold leading-snug tracking-tight">
            <Link
              href={`/blog/${post.slug}`}
              className="decoration-brand decoration-2 underline-offset-4 hover:underline"
            >
              {post.title}
            </Link>
          </Heading>
          <p className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">
            {post.summary}
          </p>
          <p className="mt-3 text-sm">
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
            , {post.readingTime.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
