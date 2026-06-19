import { profile } from "@/data/content";

const skills = ["Next.js", "TypeScript", "React", "Tailwind CSS", "Node.js", "PostgreSQL", "Vercel", "Git"];

const experience = [
  { role: "Senior Frontend Developer", company: "Tech Corp", period: "2024 – Present", desc: "Building scalable web applications with Next.js and TypeScript." },
  { role: "Full Stack Developer", company: "Startup Inc.", period: "2022 – 2024", desc: "Developed and maintained multiple SaaS products from scratch." },
  { role: "Frontend Developer", company: "Agency Co.", period: "2020 – 2022", desc: "Created responsive web interfaces for clients across various industries." },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {/* Header */}
      <div className="flex items-start gap-6 mb-12">
        <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-gray-900">
          <span className="text-2xl font-bold text-white">{profile.avatar}</span>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
          <p className="text-gray-500 mt-1">{profile.role} · {profile.location}</p>
          <div className="flex gap-4 mt-3">
            <a href={profile.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-gray-700">Twitter</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-gray-700">GitHub</a>
            <a href={`mailto:${profile.email}`} className="text-sm text-gray-400 hover:text-gray-700">Email</a>
          </div>
        </div>
      </div>

      {/* Bio */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">About me</h2>
        <div className="flex flex-col gap-3 text-gray-600 leading-relaxed">
          <p>I&apos;m a full stack developer based in {profile.location} with 6+ years of experience building web applications. I specialize in Next.js, TypeScript and modern web technologies.</p>
          <p>I&apos;m passionate about developer experience, clean code and shipping products that users love. When I&apos;m not coding, I write about web development on my blog.</p>
          <p>Currently open to freelance projects and full-time opportunities.</p>
        </div>
      </section>

      {/* Skills */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-700">{skill}</span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Experience</h2>
        <div className="flex flex-col gap-6">
          {experience.map((exp) => (
            <div key={exp.role} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="h-2.5 w-2.5 rounded-full bg-gray-900 mt-1.5 flex-shrink-0" />
                <div className="flex-1 w-px bg-gray-200 mt-2" />
              </div>
              <div className="pb-6">
                <p className="font-semibold text-gray-900">{exp.role}</p>
                <p className="text-sm text-gray-500">{exp.company} · {exp.period}</p>
                <p className="mt-2 text-sm text-gray-600">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-gray-50 p-8 text-center">
        <h2 className="text-xl font-bold text-gray-900">Let&apos;s work together</h2>
        <p className="mt-2 text-gray-500">I&apos;m available for freelance projects and full-time roles.</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-gray-900 px-8 text-sm font-semibold text-white hover:bg-gray-700"
        >
          Send me an email →
        </a>
      </section>
    </main>
  );
}
