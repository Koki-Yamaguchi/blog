import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function BlogIndex() {
  const posts = await getAllPosts();
  return (
    <main>
      <h1 className="text-2xl font-bold">{"Koki's Language Blog"}</h1>
      <ul className="mt-6 space-y-4">
        {posts.map(({ slug, meta }) => (
          <li key={slug}>
            <Link className="text-orange-600" href={`/blog/${slug}`}>
              {meta.title ?? slug}
            </Link>
            {meta.description && <p className="text-sm text-zinc-600">{meta.description}</p>}
            {meta.date && <p className="text-xs text-zinc-500">{meta.date}</p>}
          </li>
        ))}
      </ul>
    </main>
  );
}
