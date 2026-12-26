import { useEffect, useRef } from "react";

type ScrollColorWordsProps = {
  text: string;
  className?: string;
  highlights?: string[];
  /** Fallback / non-scroll text color */
  color?: string;
  /** Grey → black word reveal as the block scrolls into view */
  scrollReveal?: boolean;
  greyColor?: string;
  blackColor?: string;
};

function getHighlightIndexes(words: string[], highlights: string[]) {
  const indexes = new Set<number>();
  const normalized = words.map((word) => word.replace(/[.,!?;:"']+$/g, "").toLowerCase());

  for (const phrase of highlights) {
    const parts = phrase.trim().toLowerCase().split(/\s+/);
    for (let i = 0; i <= normalized.length - parts.length; i++) {
      if (parts.every((part, offset) => normalized[i + offset] === part)) {
        for (let offset = 0; offset < parts.length; offset++) {
          indexes.add(i + offset);
        }
      }
    }
  }

  return indexes;
}

function mixHex(from: string, to: string, t: number) {
  const parse = (hex: string) => {
    const h = hex.replace("#", "");
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ] as const;
  };
  const a = parse(from);
  const b = parse(to);
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * t);
  return `rgb(${c(0)} ${c(1)} ${c(2)})`;
}

/**
 * Body copy with optional highlight spans.
 * scrollReveal: words go grey → black on scroll down, stay black past the section,
 * and reverse to grey only when scrolling back up through the block.
 */
export default function ScrollColorWords({
  text,
  className = "",
  highlights = [],
  color = "#0f172a",
  scrollReveal = false,
  greyColor = "#94a3b8",
  blackColor = "#0f172a",
}: ScrollColorWordsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const paragraphs = text.trim().split(/\n\s*\n/);
  const allWords = paragraphs.flatMap((paragraph) => paragraph.trim().split(/\s+/));
  const highlighted = getHighlightIndexes(allWords, highlights);
  const totalWords = allWords.length;

  useEffect(() => {
    if (!scrollReveal) return;
    const container = containerRef.current;
    if (!container) return;

    const applyProgress = (progress: number) => {
      const p = Math.min(1, Math.max(0, progress));
      for (let i = 0; i < totalWords; i++) {
        const el = wordRefs.current[i];
        if (!el || highlighted.has(i)) continue;
        const start = i / totalWords;
        const end = Math.min(1, (i + 1) / totalWords + 0.08);
        const t = Math.min(1, Math.max(0, (p - start) / (end - start || 0.001)));
        el.style.color = mixHex(greyColor, blackColor, t);
      }
    };

    const update = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      // Reveal range: top of block enters lower viewport → finishes near upper third
      const rangeStart = vh * 0.88;
      const rangeEnd = vh * 0.28;

      // Scrolled past the block (below it) → stay fully black
      if (rect.bottom <= rangeEnd) {
        applyProgress(1);
        return;
      }
      // Still below the reveal window → fully grey
      if (rect.top >= rangeStart) {
        applyProgress(0);
        return;
      }

      const progress = (rangeStart - rect.top) / (rangeStart - rangeEnd);
      applyProgress(progress);
    };

    applyProgress(0);
    update();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [scrollReveal, greyColor, blackColor, highlighted, totalWords]);

  let wordIndex = 0;

  return (
    <div
      ref={containerRef}
      className={className}
      style={scrollReveal ? undefined : { color }}
    >
      {paragraphs.map((paragraph, paragraphIndex) => {
        const words = paragraph.trim().split(/\s+/);
        return (
          <p
            key={paragraphIndex}
            className={paragraphIndex < paragraphs.length - 1 ? "mb-[1.1em]" : undefined}
          >
            {words.map((word) => {
              const index = wordIndex++;
              const isHighlight = highlighted.has(index);
              return (
                <span
                  key={`${paragraphIndex}-${index}`}
                  ref={(el) => {
                    wordRefs.current[index] = el;
                  }}
                  className="inline-block mr-[0.28em]"
                  style={
                    isHighlight
                      ? { color: "#7107E7", fontWeight: 600 }
                      : scrollReveal
                        ? { color: greyColor }
                        : undefined
                  }
                >
                  {word}
                </span>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
