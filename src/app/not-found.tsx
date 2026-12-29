import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export default function NotFound() {
  return (
    <PageHeader title="This page doesn't exist.">
      <p>
        It may have moved. Try the{" "}
        <Link href="/projects" className="link">
          projects
        </Link>{" "}
        or go{" "}
        <Link href="/" className="link">
          back to the homepage
        </Link>
        .
      </p>
    </PageHeader>
  );
}
