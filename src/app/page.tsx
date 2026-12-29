import Image from "next/image";
import { SOCIALS } from "../data/socials";
import { SocialLink } from "@/components/social-link";
import { allBlogs } from "contentlayer/generated";
import { BlogListItem } from "@/components/blog/blog-list-item";
import React from "react";
import Link from "next/link";
import { LINKS } from "@/data/links";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Download } from "lucide-react";

export default function Home() {
  // Only include actual Blog posts, exclude drafts and future-published items
  const blogs = allBlogs
    .filter((b) =>
      // include only items explicitly marked as blog via frontmatter
      (b.category && String(b.category).toLowerCase() === "blog") &&
      // exclude drafts when present
      (!("draft" in b) || !b.draft) &&
      // exclude future posts
      new Date(b.publishedAt).getTime() <= Date.now()
    )
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )
    .slice(0, 2);

  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <div className="flex items-center gap-6">
          <Image
            src="/_static/ghassenpic.jpg"
            width={120}
            height={120}
             alt="Ghassen Moalla"
            className="rounded-2xl transition-all duration-300 hover:scale-105"
            priority
          />
          <div className="flex-1 space-y-4">
             <h1 className="text-2xl font-bold">Ghassen Moalla</h1>

            <div className="flex items-center gap-4">
              {SOCIALS.map((social) => (
                <SocialLink
                  key={social.label}
                  aria-label={`Follow on ${social.label}`}
                  href={social.href}
                  icon={social.icon}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
             I&apos;m a Platform Engineer at Mantu, specializing in cloud infrastructure,
             DevOps practices, and automation using Azure, Terraform, and other modern
             cloud technologies.
          </p>
          <p>
             With extensive experience in Azure DevOps, I&apos;ve implemented robust CI/CD pipelines,
             automated infrastructure deployment, and optimized cloud resources. I&apos;ve successfully
             managed and automated the deployment of over 20 Azure services, significantly
             improving deployment efficiency and reliability.
          </p>
          <p>
            I&apos;m a{" "}
            <Link
              href="/certifications"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              Microsoft Certified DevOps Engineer Expert (AZ-400)
            </Link>
            .
          </p>
          <p>
            If you have an exciting project or role that aligns with my
            expertise, please reach out at{" "}
            <a
               href="mailto:moallaghassen1@gmail.com"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
               moallaghassen1@gmail.com
            </a>{" "}
            or through any of my social channels.
          </p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <a href="/_static/Ghassen_Moalla_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Download className="h-4 w-4 mr-2" />
              Resume
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/projects">
              View Projects
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        <video
          controls
          playsInline
          preload="none"
          poster="/_static/intro/poster.png"
          width={1920}
          height={1080}
          aria-label="40-second introduction to Ghassen Moalla's work, told with on-screen text and music"
          className="aspect-video h-auto w-full rounded-lg border"
        >
          <source src="/_static/intro/intro.mp4" type="video/mp4" />
        </video>
      </section>

      <Separator />

      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">
            Latest Posts
          </h2>
          <Button variant="ghost" asChild>
              <Link href="/blog">
              View all posts
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="max-w-4xl divide-y divide-border/40">
          {blogs.map((blog) => (
            <BlogListItem key={blog.slug} blog={blog} />
          ))}
        </div>
      </section>
    </div>
  );
}
