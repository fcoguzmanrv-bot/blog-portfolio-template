"use client";

import { useState } from "react";
import Link from "next/link";
import { posts, categories } from "@/data/content";

export default function BlogPage() {
  const [selected, setSelected] = useState("All");
  const filtered = selected === "All" ? posts : posts.filter((p) => p.category === selected);

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog</h1>
      <p className="text-gray-500 mb-8">Thoughts on web development, tools and productivity.</p>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selected === cat
                ? "bg-gray-900 text-white"
                : "border border-gray-200 text-gray-600 hover:border-gray-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="flex flex-col divide-y divide-gray-100">
        {filtered.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group py-6 hover:opacity-80">
            <div className="flex items-center gap-3 mb-2">
              <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">{post.category}</span>
              <span className="text-sm text-gray-400">{post.date} · {post.readTime}</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700">{post.title}</h2>
            <p className="mt-1 text-sm text-gray-500 leading-relaxed">{post.excerpt}</p>
            <p className="mt-3 text-sm font-medium text-gray-900">Read more →</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
