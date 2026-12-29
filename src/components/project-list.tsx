import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectList({
  projects,
  heading: Heading = "h3",
}: {
  projects: Project[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="divide-y">
      {projects.map((project) => (
        <li key={project.slug} className="py-7 first:pt-0 last:pb-0">
          <Heading className="text-xl font-bold leading-snug tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="decoration-brand decoration-2 underline-offset-4 hover:underline"
            >
              {project.title}
            </Link>
          </Heading>
          <p className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <p className="mt-3 text-sm">{project.tags.join(", ")}</p>
        </li>
      ))}
    </ul>
  );
}
