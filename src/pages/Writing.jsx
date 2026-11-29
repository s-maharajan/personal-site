import { useSearchParams } from "react-router-dom";
import { sortedArticles } from "../content/writing";
import PostList from "../components/PostList";

const topics = ["All", ...new Set(sortedArticles.map((a) => a.topic))];

export default function Writing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("topic");
  const topic = requested && topics.includes(requested) ? requested : "All";
  const posts = topic === "All" ? sortedArticles : sortedArticles.filter((a) => a.topic === topic);

  const selectTopic = (next) => {
    setSearchParams(next === "All" ? {} : { topic: next }, { replace: true });
  };

  return (
    <div className="flex flex-col gap-8 pt-6">
      <header className="flex flex-col gap-3">
        <p className="fade-in font-mono text-xs uppercase tracking-[0.18em] text-accent">Writing</p>
        <h1 className="fade-in fade-in-1 font-serif text-4xl sm:text-5xl tracking-tight text-text">Essays</h1>
        <p className="fade-in fade-in-2 max-w-reading text-base leading-relaxed text-muted">
          Longer pieces on integration, cloud and AI, newest first.
        </p>
      </header>

      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2 font-mono text-xs">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => selectTopic(t)}
            aria-pressed={topic === t}
            className={`rounded-full border px-3 py-1 transition-all duration-150 motion-safe:active:scale-[0.97] ${
              topic === t ? "border-accent bg-accent text-bg" : "border-line text-muted hover:border-accent hover:text-text"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <PostList posts={posts} />
    </div>
  );
}
