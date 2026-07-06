import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import LookCard from "@/components/LookCard";
import Newsletter from "@/components/Newsletter";
import PlaceholderPlate from "@/components/PlaceholderPlate";
import { collections, values, journal } from "@/lib/data";

export default function Home() {
  const featured = collections.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-ink">
        <PlaceholderPlate />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
          <p className="eyebrow mb-6 text-ivory/80">Fall / Winter Collection</p>
          <h1 className="max-w-3xl text-balance font-display text-5xl leading-[1.05] text-ivory md:text-7xl">
            Timeless Luxury,
            <br />
            <span className="italic text-gold-soft">Reimagined.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/75 md:text-base">
            Each Tifa piece is conceived to outlast the season it was born in —
            crafted by hand, in limited number, for those who choose permanence
            over trend.
          </p>
          <Link
            href="/collection"
            className="mt-10 inline-flex items-center gap-3 border border-ivory/60 px-8 py-4 text-xs uppercase tracking-[0.25em] text-ivory transition-colors hover:border-gold-soft hover:text-gold-soft"
          >
            Explore the Collection
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-y border-line bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 py-14 md:grid-cols-4 md:px-10">
          {values.map((v) => (
            <div key={v.title}>
              <p className="font-display text-lg text-ink">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">{v.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured collection */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <RevealOnScroll className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">The Edit</p>
            <h2 className="max-w-xl text-balance font-display text-3xl text-ink md:text-4xl">
              A curated selection from the current collection.
            </h2>
          </div>
          <Link
            href="/collection"
            className="eyebrow flex items-center gap-2 text-ink hover:text-gold"
          >
            View full lookbook
            <ArrowRight size={14} />
          </Link>
        </RevealOnScroll>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {featured.map((look, i) => (
            <RevealOnScroll key={look.id} delay={i * 0.06}>
              <LookCard look={look} />
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Editorial / about teaser */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-0 md:grid-cols-2">
          <RevealOnScroll className="relative aspect-[4/5] w-full md:aspect-auto md:h-[600px]">
            <PlaceholderPlate label="The Atelier" title="Florence, Italy" />
          </RevealOnScroll>
          <RevealOnScroll className="px-6 py-16 md:px-16 md:py-0">
            <p className="eyebrow mb-6 text-ivory/60">Our Story</p>
            <h2 className="text-balance font-display text-3xl leading-tight md:text-4xl">
              Founded on the belief that true luxury is quiet.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/70">
              Tifa Fashion was born from a single atelier in Florence, where a
              small team of artisans still cut, drape, and finish every piece
              by hand. Two decades later, that discipline remains unchanged.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-gold-soft hover:text-gold"
            >
              Discover our heritage
              <ArrowRight size={16} />
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* Journal */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <RevealOnScroll className="mb-14">
          <p className="eyebrow mb-4">Journal</p>
          <h2 className="max-w-xl text-balance font-display text-3xl text-ink md:text-4xl">
            Notes on craft, design, and permanence.
          </h2>
        </RevealOnScroll>

        <div className="grid gap-10 md:grid-cols-2">
          {journal.map((entry, i) => (
            <RevealOnScroll key={entry.id} delay={i * 0.1} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <PlaceholderPlate label="Journal" />
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-6 font-display text-2xl text-ink">{entry.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-stone">{entry.excerpt}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <RevealOnScroll className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-4">Stay Informed</p>
              <h2 className="max-w-lg text-balance font-display text-3xl text-ink md:text-4xl">
                Be the first to know of new arrivals and private events.
              </h2>
            </div>
            <Newsletter />
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
