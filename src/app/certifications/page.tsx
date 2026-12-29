import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { CERTIFICATIONS } from "@/data/certifications";
import { generatePageMetadata } from "../seo";

export const metadata = generatePageMetadata({
  title: "Certifications",
  description:
    "Ghassen Moalla's certifications from Microsoft, HashiCorp and Google Cloud, with links to verify each one.",
  path: "/certifications",
});

export default function Certifications() {
  return (
    <>
      <PageHeader title="Certifications">
        <p>Each one links to the issuer&apos;s own record.</p>
      </PageHeader>
      <ul className="divide-y border-t">
        {CERTIFICATIONS.map((cert) => (
          <li
            key={cert.code}
            className="grid items-center gap-5 py-8 sm:grid-cols-[17rem_1fr] sm:gap-10"
          >
            <Image
              src={cert.image}
              alt={`${cert.title} certificate`}
              width={544}
              height={306}
              sizes="(max-width: 640px) 100vw, 272px"
              className="aspect-video w-full rounded-lg border bg-white object-contain"
            />
            <div>
              <h2 className="text-xl font-bold tracking-tight">{cert.title}</h2>
              <p className="mt-1 text-muted-foreground">
                {cert.issuer} {cert.code}, {cert.date}
              </p>
              <p className="mt-4">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                  aria-label={`Verify ${cert.title} (opens in a new tab)`}
                >
                  Verify
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
