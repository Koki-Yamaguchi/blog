import fs from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";

export type PostMeta = {
  title: string;
  date?: string;
  description?: string;
};

// Shape of an imported MDX file
export type MDXModule = {
  default: ComponentType;
  metadata?: PostMeta;
};

const CONTENT_DIR = path.join(process.cwd(), "src/content");

export async function getAllSlugs(): Promise<string[]> {
  const files = await fs.readdir(CONTENT_DIR);
  return files.filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, ""));
}

export async function getPostMeta(slug: string): Promise<PostMeta> {
  const mod = (await import(`@/content/${slug}.mdx`)) as MDXModule;
  return mod.metadata ?? { title: slug };
}

export async function getAllPosts(): Promise<Array<{ slug: string; meta: PostMeta }>> {
  const slugs = await getAllSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => ({ slug, meta: await getPostMeta(slug) }))
  );
  return posts.sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""));
}
