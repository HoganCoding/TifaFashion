"use client";

import { useMemo, useState } from "react";
import LookCard from "./LookCard";
import RevealOnScroll from "./RevealOnScroll";
import type { Look } from "@/lib/data";

export default function CollectionGrid({ looks }: { looks: Look[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(looks.map((l) => l.category)))],
    [looks]
  );
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? looks : looks.filter((l) => l.category === active);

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
                ? "border-ink bg-ink text-ivory"
                : "border-line text-stone hover:border-ink hover:text-ink"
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
