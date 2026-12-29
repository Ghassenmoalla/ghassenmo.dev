"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteMetadata } from "@/data/siteMetadata";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { href: "/projects", name: "Projects" },
  { href: "/certifications", name: "Certifications" },
  { href: "/blog", name: "Writing" },
];

export function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="flex flex-wrap items-center gap-x-8 gap-y-2 py-6">
      <Link href="/" className="mr-auto text-lg font-bold tracking-tight">
        {siteMetadata.title}
      </Link>
      <nav
        aria-label="Main"
        className="order-last flex w-full gap-6 sm:order-none sm:w-auto"
      >
        {NAV.map(({ href, name }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`py-1 decoration-brand decoration-2 underline-offset-8 hover:text-foreground ${
                active ? "underline" : "text-muted-foreground"
              }`}
            >
              {name}
            </Link>
          );
        })}
      </nav>
      <ThemeToggle />
    </header>
  );
}
