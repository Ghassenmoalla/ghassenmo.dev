import Image from "next/image";
import Link from "next/link";
import { allBlogs } from "contentlayer/generated";
import { PostList } from "@/components/post-list";
import { ProjectList } from "@/components/project-list";
import { Results } from "@/components/results";
import { Section } from "@/components/section";
import { CERTIFICATIONS } from "@/data/certifications";
import { EXPERIENCE } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { siteMetadata } from "@/data/siteMetadata";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteMetadata.title,
  jobTitle: siteMetadata.role,
  description: siteMetadata.description,
  url: siteMetadata.siteUrl,
  image: `${siteMetadata.siteUrl}/_static/ghassen-moalla.jpg`,
  worksFor: { "@type": "Organization", name: "Mantu" },
  sameAs: [siteMetadata.linkedin, siteMetadata.github],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <section className="grid gap-8 pb-14 pt-6 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:pt-14">
        <div className="order-2 md:order-1">
          <h1 className="max-w-[17ch] [text-wrap:balance] text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Ghassen Moalla builds Azure platforms and keeps them running.
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
            I&apos;m a DevOps &amp; Cloud Engineer at Mantu, an international
            consulting group, based in Tunis. I work with Kubernetes, Terraform
            and CI/CD in production, and lately on giving AI assistants safe
            access to company systems.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={siteMetadata.resume} className="button">
              Resume (PDF)
            </a>
            <a href={`mailto:${siteMetadata.email}`} className="link">
              Email me
            </a>
            <a
              href={siteMetadata.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="link"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <Image
          src="/_static/ghassen-moalla.jpg"
          width={220}
          height={220}
          alt="Ghassen Moalla"
          className="order-1 h-28 w-28 rounded-2xl object-cover md:order-2 md:h-52 md:w-52"
          priority
        />
      </section>

      <Section title="In 40 seconds">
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
        <details className="mt-4 text-muted-foreground">
          <summary className="w-fit cursor-pointer hover:text-foreground">
            Read the video as text
          </summary>
          <div className="mt-3 max-w-[60ch] space-y-3 leading-relaxed">
            <p>
              Ghassen Moalla, DevOps &amp; Cloud Engineer. I build Azure
              platforms and keep them running.
            </p>
            <p>
              Results at Mantu: deployment time went from 4 h to 1 h 25 min,
              incident recovery from 90 to 45 minutes, and Azure spend fell to
              82% of what it was.
            </p>
            <p>
              Secure ERP access for AI assistants: an MCP gateway sits between
              the assistants and the ERP. It is built and run on Azure, with
              single sign-on, and no ERP credentials are shared with the AI.
            </p>
            <p>
              Production on Kubernetes: 30+ services migrated, 99.9% SLA
              achieved, 6 teams supported.
            </p>
            <p>
              Certifications: Microsoft AZ-400 and AZ-104, HashiCorp Terraform
              Associate, and Google Cloud Associate Cloud Engineer.
            </p>
          </div>
        </details>
      </Section>

      <Section title="Results at Mantu">
        <Results />
      </Section>

      <Section title="Selected work" href="/projects" linkText="All projects">
        <ProjectList projects={PROJECTS.filter((p) => p.featured)} />
      </Section>

      <Section title="Experience">
        <ol className="divide-y">
          {EXPERIENCE.map((job) => (
            <li
              key={job.period}
              className="grid gap-1 py-6 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-6"
            >
              <p className="text-muted-foreground">{job.period}</p>
              <div>
                <h3 className="font-bold">
                  {job.role}, {job.company}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {job.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 border-t pt-6 leading-relaxed text-muted-foreground">
          Engineering degree in IT Architecture and Cloud Computing from ESPRIT,
          after a bachelor&apos;s in ICT from ENET&apos;Com. I work in English
          and French; Arabic is my first language.
        </p>
      </Section>

      <Section
        title="Certifications"
        href="/certifications"
        linkText="See the certificates"
      >
        <ul className="divide-y">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.code}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 first:pt-0 last:pb-0"
            >
              <span>
                <span className="font-bold">{cert.title}</span>
                <span className="text-muted-foreground">
                  , {cert.issuer} {cert.code}
                </span>
              </span>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
                aria-label={`Verify ${cert.title} (opens in a new tab)`}
              >
                Verify
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Writing">
        <PostList posts={allBlogs} />
      </Section>

      <Section title="Contact">
        <p className="max-w-[50ch] text-xl leading-relaxed">
          Working on something that has to stay up? Write to me at{" "}
          <a href={`mailto:${siteMetadata.email}`} className="link">
            {siteMetadata.email}
          </a>{" "}
          or{" "}
          <Link
            href={siteMetadata.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="on LinkedIn (opens in a new tab)"
            className="link"
          >
            on LinkedIn
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
