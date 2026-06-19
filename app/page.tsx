import Link from "next/link";
import { profile, posts, projects } from "@/data/content";

export default function Home() {
  const recentPosts = posts.slice(0, 3);
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {/* Hero */}
      <section className="mb-20">
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Hey, I&apos;m {profile.name} 👋
            </h1>
            <p className="mt-4 text-lg text-gray-600">{profile.role}</p>
            <p className="mt-3 text-gray-500 leading-relaxed">{profile.bio}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-10 items-center justify-center rounded-full bg-gray-900 px-6 text-sm font-semibold text-white hover:bg-gray-700"
              >
                Get in touch →
              </a>
              <Link
                href="/projects"
                className="inline-flex h-10 items-center justify-center rounded-full border border-gray-200 px-6 text-sm font-semibold text-gray-700 hover:border-gray-400"
              >
                View projects
              </Link>
            </div>
          </div>
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-gray-900 sm:h-24 sm:w-24">
            <span className="text-2xl font-bold text-white">{profile.avatar}</span>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Projects</h2>
          <Link href="/projects" className="text-sm text-gray-500 hover:text-gray-900 underline">View all</Link>
        </div>
        <div className="flex flex-col gap-4">
          {featuredProjects.map((p) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-gray-100 p-5 transition-all hover:border-gray-300 hover:shadow-sm"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">{p.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">{tag}</span>
                  ))}
                </div>
              </div>
              <svg className="h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ))}
        </div>
      </section>

      {/* Recent posts */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Posts</h2>
          <Link href="/blog" className="text-sm text-gray-500 hover:text-gray-900 underline">View all</Link>
        </div>
        <div className="flex flex-col divide-y divide-gray-100">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center justify-between gap-4 py-4 hover:opacity-80"
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">{post.title}</p>
                <p className="mt-0.5 text-sm text-gray-500">{post.date} · {post.readTime}</p>
              </div>
              <span className="flex-shrink-0 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">{post.category}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
