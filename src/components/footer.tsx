import { siteMetadata } from "@/data/siteMetadata";

export function Footer() {
  return (
    <footer className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t py-8 text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {siteMetadata.title}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        <li>
          <a
            href={siteMetadata.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a href={siteMetadata.github} className="hover:text-foreground">
            GitHub
          </a>
        </li>
        <li>
          <a href={siteMetadata.repo} className="hover:text-foreground">
            Source code
          </a>
        </li>
      </ul>
    </footer>
  );
}
