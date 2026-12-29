import type { MetadataRoute } from "next";
import { allBlogs } from "contentlayer/generated";
import { PROJECTS } from "@/data/projects";
import { siteMetadata } from "@/data/siteMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteMetadata.siteUrl}${path}`;
  return [
    ...["", "/projects", "/certifications", "/blog"].map((p) => ({
      url: url(p),
    })),
    ...PROJECTS.map(({ slug }) => ({ url: url(`/projects/${slug}`) })),
    ...allBlogs.map((post) => ({
      url: url(`/blog/${post.slug}`),
      lastModified: post.publishedAt,
    })),
  ];
}
