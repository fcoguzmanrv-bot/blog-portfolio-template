import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "@/data/content";
import { use } from "react";

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.category === post.category && p.slug !== post.slug).slice(0, 2);

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {/* Back */}
      <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900">
        ← Back to Blog
      </Link>

      {/* Header */}
      <div className="mt-6 mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">{post.category}</span>
          <span className="text-sm text-gray-400">{post.date} · {post.readTime}</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 leading-tight">{post.title}</h1>
        <p className="mt-4 text-lg text-gray-500">{post.excerpt}</p>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 mb-10" />

      {/* Content */}
      <div className="prose prose-gray max-w-none">
        {post.content.split("\n\n").map((block, i) => {
          if (block.startsWith("## ")) {
            return <h2 key={i} className="text-xl font-bold text-gray-900 mt-8 mb-3">{block.replace("## ", "")}</h2>;
          }
          if (block.startsWith("```")) {
            const code = block.replace(/```\w*\n?/, "").replace(/```$/, "");
            return (
              <pre key={i} className="rounded-xl bg-gray-900 p-4 text-sm text-gray-100 overflow-x-auto my-4">
                <code>{code}</code>
              </pre>
            );
          }
          return <p key={i} className="text-gray-600 leading-relaxed mb-4">{block}</p>;
        })}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16 border-t border-gray-100 pt-10">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Related Posts</h3>
          <div className="flex flex-col gap-4">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex items-center justify-between rounded-2xl border border-gray-100 p-5 hover:border-gray-300">
                <div>
                  <p className="font-medium text-gray-900">{p.title}</p>
                  <p className="text-sm text-gray-500">{p.date} · {p.readTime}</p>
                </div>
                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
