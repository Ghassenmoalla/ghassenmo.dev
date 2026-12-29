import type { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  publishedTime?: string;
};

export function generatePageMetadata({
  title,
  description,
  path,
  publishedTime,
}: PageMetadata): Metadata {
  const shared = { title, description, images: ["/opengraph-image"] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...shared,
      url: path,
      siteName: siteMetadata.title,
      locale: "en_US",
      ...(publishedTime
        ? { type: "article", publishedTime }
        : { type: "website" }),
    },
    twitter: { ...shared, card: "summary_large_image" },
  };
}
