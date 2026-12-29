import { PageHeader } from "@/components/page-header";
import { ProjectList } from "@/components/project-list";
import { PROJECTS } from "@/data/projects";
import { generatePageMetadata } from "../seo";

export const metadata = generatePageMetadata({
  title: "Projects",
  description:
    "Cloud and DevOps projects by Ghassen Moalla: Kubernetes, Terraform, CI/CD, Ansible and API gateways on Azure.",
  path: "/projects",
});

export default function Projects() {
  return (
    <>
      <PageHeader title="Projects">
        <p>Work from Mantu first, then smaller things I built to learn.</p>
      </PageHeader>
      <div className="border-t pt-10">
        <ProjectList projects={PROJECTS} heading="h2" />
      </div>
    </>
  );
}
