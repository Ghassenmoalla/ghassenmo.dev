import { allBlogs } from "contentlayer/generated";
import { PageHeader } from "@/components/page-header";
import { PostList } from "@/components/post-list";
import { generatePageMetadata } from "../seo";

export const metadata = generatePageMetadata({
  title: "Writing",
  description:
    "Guides by Ghassen Moalla on Azure, CI/CD, Ansible and secure deployments.",
  path: "/blog",
});

export default function Blog() {
  return (
    <>
      <PageHeader title="Writing">
        <p>Guides to things I have set up on Azure and with Ansible.</p>
      </PageHeader>
      <div className="border-t pt-10">
        <PostList posts={allBlogs} heading="h2" />
      </div>
    </>
  );
}
