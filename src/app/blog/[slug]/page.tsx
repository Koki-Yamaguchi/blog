import type { Metadata } from "next";
import type { MDXModule } from "@/lib/posts";
import { getAllSlugs, getPostMeta } from "@/lib/posts";

type Params = { slug: string };

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params;
  const meta = await getPostMeta(slug);
  return {
    title: meta.title ?? slug,
    description: meta.description,
  };
}

export default async function Page(
  { params }: { params: Promise<Params> }
) {
  const { slug } = await params;
  const mod = (await import(`@/content/${slug}.mdx`)) as MDXModule;
  const Post = mod.default;
  return <Post />;
}
