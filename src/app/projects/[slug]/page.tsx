import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects } from "contentlayer/generated";
import { generatePageMetadata } from "@/app/seo";
import { Flow } from "@/components/flow";
import { Mdx } from "@/components/mdx";
import { PageHeader } from "@/components/page-header";
import { PROJECTS } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();
  return generatePageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  const content = allProjects.find((p) => p.slug === slug);
  if (!project || !content) notFound();

  return (
    <article>
      <PageHeader title={project.title}>
        <p>{project.description}</p>
        <p className="mt-4 text-base text-foreground">
          {project.tags.join(", ")}
        </p>
        {project.demo && (
          <p className="mt-4 text-base">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Open the live version
            </a>
          </p>
        )}
        {project.repo && (
          <p className="mt-4 text-base">
            <a href={project.repo} className="link">
              Code on GitHub
            </a>
          </p>
        )}
      </PageHeader>
      <Flow steps={project.flow} focus={project.focus} />
      <div className="pt-12">
        <Mdx code={content.body.code} />
      </div>
      <p className="mt-14">
        <Link href="/projects" className="link">
          All projects
        </Link>
      </p>
    </article>
  );
}
