import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { isoMonth } from "../content/writing";

export default function PostList({ posts, numbered = false }) {
  return (
    <ol className="flex flex-col divide-y divide-line border-y border-line">
      {posts.map((a, i) => (
        <li key={a.slug}>
          <Link
            to={`/writing/${a.slug}`}
            className={`group grid gap-x-6 gap-y-1 py-6 ${numbered ? "sm:grid-cols-[3rem_1fr]" : ""}`}
          >
            {numbered && (
              <span className="font-mono text-sm text-faint" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            )}
            <div>
              <p className="font-mono text-xs text-faint">
                <time dateTime={isoMonth(a.date)}>{a.date}</time> · {a.readTime}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl sm:text-2xl/8 leading-snug text-text group-hover:text-accent transition-colors">
                  {a.title}
                </h3>
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 text-faint opacity-0 transition-all duration-200 sm:inline-block motion-safe:-translate-x-1 group-hover:text-accent group-hover:opacity-100 motion-safe:group-hover:translate-x-0"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 max-w-reading text-sm leading-relaxed text-muted line-clamp-2">{a.summary}</p>
              <p className="mt-2 font-mono text-xs text-accent">#{a.topic.toLowerCase().replace(/\s+/g, "-")}</p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
