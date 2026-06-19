import { projects } from "@/data/content";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Projects</h1>
      <p className="text-gray-500 mb-10">Things I&apos;ve built. Open source and commercial.</p>

      <div className="flex flex-col gap-4">
        {projects.map((p) => (
          <div key={p.title} className="group rounded-2xl border border-gray-100 p-6 hover:border-gray-300 hover:shadow-sm transition-all">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="font-bold text-gray-900">{p.title}</h2>
                  {p.featured && (
                    <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-700">Featured</span>
                  )}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                {p.link !== "#" && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700">
                    Live →
                  </a>
                )}
                {p.github !== "#" && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:border-gray-400">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
