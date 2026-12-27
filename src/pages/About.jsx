import { site } from "../content/site";
import { profile } from "../content/profile";
import { GithubIcon, LinkedinIcon } from "../components/Icons";

export default function About() {
  return (
    <div className="flex max-w-reading flex-col gap-6 pt-6">
      <header className="flex flex-col gap-3">
        <p className="fade-in font-mono text-xs uppercase tracking-[0.18em] text-accent">About</p>
        <h1 className="fade-in fade-in-1 font-serif text-4xl sm:text-5xl tracking-tight text-text">Hi, I&apos;m {site.name}.</h1>
      </header>

      <p className="text-base leading-relaxed text-muted">{profile.bio}</p>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        {site.links.github && (
          <a href={site.links.github} target="_blank" rel="noreferrer" className="btn-primary">
            <GithubIcon className="h-3.5 w-3.5" /> GitHub
          </a>
        )}
        {site.links.linkedin && (
          <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
            <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
          </a>
        )}
      </div>
    </div>
  );
}
