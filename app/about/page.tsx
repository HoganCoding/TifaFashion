import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";
import PlaceholderPlate from "@/components/PlaceholderPlate";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story of Tifa Fashion — a Florence-born atelier dedicated to timeless craftsmanship and quiet luxury.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-4">Since 2004</p>
          <h1 className="text-balance font-display text-4xl leading-tight text-ink md:text-6xl">
            Luxury, in its most honest form.
          </h1>
        </RevealOnScroll>
      </section>

      <RevealOnScroll className="relative mx-auto mt-16 aspect-[16/9] w-full max-w-6xl overflow-hidden md:mt-20">
        <PlaceholderPlate label="Since 2004" title="The Tifa Atelier" />
      </RevealOnScroll>

      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:gap-20 md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-6">The Beginning</p>
          <p className="font-display text-2xl leading-relaxed text-ink md:text-3xl">
            Tifa Fashion began in a single room above a leather workshop in
            Florence — three tailors, one pattern table, and a conviction
            that clothing should be built to be inherited, not discarded.
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <p className="text-sm leading-relaxed text-stone md:text-base">
            Two decades later, that same conviction shapes every decision we
            make — from the mills we source cloth from, to the number of
            pieces we allow into the world each season. We do not chase
            trend cycles. We build silhouettes meant to be worn for years,
            then passed down.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-stone md:text-base">
            Today, our ateliers in Florence and Milan continue to cut,
            drape, and finish every garment by hand, working in numbered
            runs so small that no piece is ever truly mass-produced.
          </p>
        </RevealOnScroll>
      </section>

      <section className="border-y border-line bg-charcoal py-24 text-ivory">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <RevealOnScroll>
            <p className="font-display text-3xl italic leading-relaxed md:text-4xl">
              &ldquo;We do not design for a season. We design for the
              decade after.&rdquo;
            </p>
            <p className="eyebrow mt-8 text-ivory/60">
              — Creative Director, Tifa Fashion
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 md:px-10">
        <RevealOnScroll className="mb-14 text-center">
          <p className="eyebrow mb-4">Our Craft</p>
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            Three principles, unchanged since 2004.
          </h2>
        </RevealOnScroll>

        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Hand-Cut Patterns",
              copy: "Every pattern is drafted and cut by hand before a single stitch is sewn.",
            },
            {
              title: "Traceable Fabric",
              copy: "Every textile is sourced from certified, ethically audited mills.",
            },
            {
              title: "Numbered Editions",
              copy: "Each piece bears a hand-stamped number, part of a run of no more than 200.",
            },
          ].map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.08} className="border-t border-line pt-6">
              <p className="font-display text-xl text-ink">{item.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-stone">{item.copy}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}
