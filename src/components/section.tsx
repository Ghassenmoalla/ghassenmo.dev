import Link from "next/link";

type Props = {
  title: string;
  href?: string;
  linkText?: string;
  children: React.ReactNode;
};

export function Section({ title, href, linkText, children }: Props) {
  return (
    <section className="grid gap-6 border-t py-12 md:grid-cols-[13rem_1fr] md:gap-10 md:py-16">
      <div className="flex items-baseline justify-between gap-4 md:block">
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
        {href && (
          <Link href={href} className="link md:mt-3 md:inline-block">
            {linkText}
          </Link>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
