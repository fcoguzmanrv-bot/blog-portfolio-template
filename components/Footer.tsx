import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">© 2026 {profile.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href={profile.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-gray-700">Twitter</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-gray-700">GitHub</a>
          <a href={`mailto:${profile.email}`} className="text-sm text-gray-400 hover:text-gray-700">Email</a>
        </div>
      </div>
    </footer>
  );
}
