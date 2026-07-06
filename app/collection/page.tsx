import type { Metadata } from "next";
import CollectionGrid from "@/components/CollectionGrid";
import RevealOnScroll from "@/components/RevealOnScroll";
import { collections } from "@/lib/data";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Explore the full Tifa Fashion lookbook — outerwear, eveningwear, ready-to-wear, and accessories crafted in limited runs.",
};

export default function CollectionPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-4">Fall / Winter</p>
          <h1 className="max-w-2xl text-balance font-display text-4xl text-ink md:text-6xl">
            The Full Collection
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-stone md:text-base">
            Nine looks, each produced in a numbered, limited run. Filter by
            category to explore the pieces that define this season.
          </p>
        </RevealOnScroll>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <CollectionGrid looks={collections} />
      </section>
    </div>
  );
}
