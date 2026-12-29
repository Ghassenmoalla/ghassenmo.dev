export type Certification = {
  title: string;
  issuer: string;
  code: string;
  date: string;
  url: string;
  image: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "DevOps Engineer Expert",
    issuer: "Microsoft",
    code: "AZ-400",
    date: "2026",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/MOALLAGhassen-2821/96A3A219C7CFDE4D",
    image: "/_static/certifications/az-400.png",
  },
  {
    title: "Terraform Associate",
    issuer: "HashiCorp",
    code: "004",
    date: "2026",
    url: "https://www.credly.com/badges/6d991331-b283-42bf-a59b-a602ae51bcc4/public_url",
    image: "/_static/certifications/terraform-associate.png",
  },
  {
    title: "Azure Administrator Associate",
    issuer: "Microsoft",
    code: "AZ-104",
    date: "2026",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/MOALLAGhassen-2821/D7EEBC5043B146FD?sharingId=2B43FF394BA9B282",
    image: "/_static/certifications/az-104.jpg",
  },
  {
    title: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    code: "ACE",
    date: "2025",
    url: "https://www.credly.com/badges/9cf18c2a-5b92-4bcf-a14b-2577d7632096/public_url",
    image: "/_static/certifications/asc.png",
  },
  {
    title: "Azure Fundamentals",
    issuer: "Microsoft",
    code: "AZ-900",
    date: "2024",
    url: "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=414&cvid=o4mg5OVrNavBIxxFQd0ySQ==",
    image: "/_static/certifications/az-900.png",
  },
];
