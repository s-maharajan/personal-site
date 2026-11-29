import { Link } from "react-router-dom";
import { Rss } from "lucide-react";
import { site } from "../content/site";
import { learningSections } from "../content/learning";
import { allEntries } from "../lib/learning";
import { GithubIcon, LinkedinIcon } from "./Icons";

// The year of the newest content, so the prerendered page and the browser agree.
const year = allEntries[0].date.slice(0, 4);
import { navLinks } from "../content/nav";
import { profile } from "../content/profile";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line pt-10 pb-12 print-hidden font-sans text-sm text-muted">
      <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-2">
          <span className="font-serif text-lg text-text">{site.handle}<span className="text-accent">.</span></span>
          <p className="max-w-xs leading-relaxed">{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-faint">Site</p>
          <ul className="flex flex-col gap-1.5">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-accent transition-colors">{l.label}</Link></li>
            ))}
            <li><a href="/feed.xml" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"><Rss className="h-3.5 w-3.5" aria-hidden="true" />RSS</a></li>
            {site.links.github && (
              <li><a href={site.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"><GithubIcon className="h-3.5 w-3.5" />GitHub</a></li>
            )}
            {site.links.linkedin && (
              <li><a href={site.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"><LinkedinIcon className="h-3.5 w-3.5" />LinkedIn</a></li>
            )}
            {profile.openSource.map((project) => (
              <li key={project.name}>
                <a href={project.url} target="_blank" rel="noreferrer" className="font-mono text-xs hover:text-accent transition-colors">{project.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Learning sections">
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-faint">Learning</p>
          <ul className="flex flex-col gap-1.5">
            {learningSections.map((s) => (
              <li key={s.slug}>
                <Link to={`/learning/${s.slug}`} className="hover:text-accent transition-colors">{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mt-10 border-t border-line pt-4 font-mono text-xs text-faint">
        © {year} {site.handle} · Built with React and Vite, hosted on Vercel.
      </p>
    </footer>
  );
}
