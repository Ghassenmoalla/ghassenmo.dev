export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  /** Drawn as a left-to-right diagram on the project page. */
  flow: string[];
  /** Index of the step this project built. */
  focus: number;
  /** Public address where visitors can use the project. */
  demo?: string;
  repo?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "mcp-gateway",
    title: "MCP gateway between AI assistants and an ERP",
    description:
      "Lets assistants such as Claude and Dust query the company ERP through single sign-on, without ever holding ERP credentials.",
    tags: ["Azure API Management", "Entra ID", "OAuth 2.0", "MCP"],
    flow: ["AI assistant", "MCP gateway", "ERP"],
    focus: 1,
    featured: true,
  },
  {
    slug: "aks-migration",
    title: "Moving 30+ microservices to Kubernetes",
    description:
      "Migrated more than 30 services to AKS, packaged with Helm and deployed from Git with Argo CD.",
    tags: ["AKS", "Helm", "Argo CD", "Docker"],
    flow: ["Git repository", "Argo CD", "AKS cluster"],
    focus: 1,
    featured: true,
  },
  {
    slug: "terraform-code-generator",
    title: "A Terraform generator for every Azure resource",
    description:
      "Fill in a form and get Terraform code for any of the 1,130 resource types in the azurerm provider.",
    tags: ["Terraform", "Azure", "JavaScript", "GitHub Actions"],
    flow: ["Provider schema", "Generator", "main.tf"],
    focus: 1,
    demo: "https://terraform-code-generator.vercel.app",
    featured: true,
  },
  {
    slug: "terraform-module-refactoring-azure-application-insights-web-tests",
    title: "A Terraform module that stopped recreating resources",
    description:
      "Reordering a list used to destroy and rebuild production web tests. Moving from count to for_each fixed it.",
    tags: ["Terraform", "Azure", "Application Insights"],
    flow: ["map(object) input", "for_each module", "Azure web tests"],
    focus: 1,
    featured: true,
  },
  {
    slug: "yarp-load-balancer-implementation",
    title: "Replacing IIS request routing with YARP",
    description:
      "A proof of concept that made load balancing 19% more efficient and cut response time by 40 ms.",
    tags: ["YARP", ".NET", "IIS"],
    flow: ["Client", "YARP proxy", "Backend services"],
    focus: 1,
    featured: true,
  },
  {
    slug: "azure-devops-ci-fix",
    title: "Fixing a flaky npm install in CI",
    description:
      "A build step failed at random. Switching to npm ci and cleaning the workspace made it dependable.",
    tags: ["Azure DevOps", "YAML", "npm"],
    flow: ["Clean workspace", "npm ci", "Build"],
    focus: 1,
  },
  {
    slug: "zero-downtime-deployments-with-blue-green-strategy-on-azure",
    title: "Blue-green deployments on Azure App Service",
    description:
      "GitHub Actions deploys to a staging slot, then swaps it into production without downtime.",
    tags: ["App Service", "GitHub Actions", "Node.js"],
    flow: ["GitHub Actions", "Staging slot", "Production slot"],
    focus: 1,
  },
  {
    slug: "ansible-certificate-tracker",
    title: "Certificate expiry tracker for Windows servers",
    description:
      "An Ansible playbook that lists expired certificates and those due within two weeks.",
    tags: ["Ansible", "Windows Server"],
    flow: ["Windows servers", "Ansible playbook", "Expiry report"],
    focus: 1,
    repo: "https://github.com/Ghassenmoalla/certificate-expiration-tracker",
  },
  {
    slug: "cicd-with-github-actions",
    title: "Node.js to App Service with GitHub Actions",
    description:
      "A two-stage pipeline that builds once and deploys the same artifact to Azure.",
    tags: ["GitHub Actions", "App Service", "Node.js"],
    flow: ["Push to main", "Build artifact", "App Service"],
    focus: 1,
  },
];
