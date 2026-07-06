"use client";

import { useMemo, useState } from "react";
import LookCard from "./LookCard";
import RevealOnScroll from "./RevealOnScroll";
import type { Look } from "@/lib/content";

export default function CollectionGrid({ looks, allLabel }: { looks: Look[]; allLabel: string }) {
  const categories = useMemo(
    () => [allLabel, ...Array.from(new Set(looks.map((l) => l.category)))],
    [looks, allLabel]
  );
  const [active, setActive] = useState(allLabel);

  // A previously-selected category string won't match the new locale's text
  // after a language switch, so reset the filter when the label set changes.
  // Adjusted during render (React's recommended pattern) rather than in an
  // effect, to avoid an extra render pass.
  const [prevAllLabel, setPrevAllLabel] = useState(allLabel);
  if (allLabel !== prevAllLabel) {
    setPrevAllLabel(allLabel);
    setActive(allLabel);
  }

  const filtered = active === allLabel ? looks : looks.filter((l) => l.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`eyebrow border px-5 py-2 transition-colors ${
              active === category
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {filtered.map((look, i) => (
          <RevealOnScroll key={look.id} delay={(i % 6) * 0.05}>
            <LookCard look={look} />
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
