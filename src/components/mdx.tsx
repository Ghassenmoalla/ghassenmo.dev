import Link from "next/link";
import { getMDXComponent } from "next-contentlayer2/hooks";

function CustomLink({ href = "", ...props }: React.ComponentProps<"a">) {
  return href.startsWith("/") ? (
    <Link href={href}>{props.children}</Link>
  ) : (
    <a href={href} {...props} />
  );
}

export function Mdx({ code }: { code: string }) {
  const Content = getMDXComponent(code);
  return (
    <div className="prose prose-lg prose-neutral max-w-[68ch] dark:prose-invert">
      <Content components={{ a: CustomLink }} />
    </div>
  );
}
