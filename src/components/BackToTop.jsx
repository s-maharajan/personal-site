import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scrollTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`print-hidden fixed right-4 bottom-6 z-40 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 font-mono text-xs text-muted shadow-sm backdrop-blur-xs transition-all duration-200 hover:border-accent hover:text-accent motion-safe:active:scale-[0.97] sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Top</span>
    </button>
  );
}
