import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allBlogs } from "contentlayer/generated";
import { generatePageMetadata } from "@/app/seo";
import { Mdx } from "@/components/mdx";
import { PageHeader } from "@/components/page-header";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allBlogs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = allBlogs.find((p) => p.slug === slug);
  if (!post) notFound();
  return generatePageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${slug}`,
    publishedTime: post.publishedAt,
  });
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = allBlogs.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <PageHeader title={post.title}>
        <p>{post.summary}</p>
        <p className="mt-4 text-base">
          <time dateTime={post.publishedAt}>
            {formatDate(post.publishedAt)}
          </time>
          , {post.readingTime.text}
          {post.externalUrl && (
            <>
              . Also{" "}
              <a href={post.externalUrl} className="link">
                on Medium
              </a>
            </>
          )}
        </p>
      </PageHeader>
      {post.image && (
        <Image
          src={post.image}
          alt={`Architecture diagram for ${post.title}`}
          width={1200}
          height={770}
          className="mb-12 h-auto w-full rounded-lg bg-white"
        />
      )}
      <Mdx code={post.body.code} />
      <p className="mt-14">
        <Link href="/blog" className="link">
          All writing
        </Link>
      </p>
    </article>
  );
}
