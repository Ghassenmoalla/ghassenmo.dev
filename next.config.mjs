import { withContentlayer } from "next-contentlayer2";

const RESUME = "/_static/Ghassen_Moalla_Resume.pdf";

const REMOVED_PROJECTS = [
  "angular-spring-boot-cicd-pipeline",
  "ansible-infrastructure-automation",
  "azure-devops-cicd-pipeline-implementation",
  "flutter-task-management-app",
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  redirects: async () => [
    { source: "/resume", destination: RESUME, permanent: false },
    { source: "/_static/resume.pdf", destination: RESUME, permanent: false },
    ...REMOVED_PROJECTS.map((slug) => ({
      source: `/projects/${slug}`,
      destination: "/projects",
      permanent: false,
    })),
  ],
};

export default withContentlayer(nextConfig);
