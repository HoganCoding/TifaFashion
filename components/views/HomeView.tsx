"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import LookCard from "@/components/LookCard";
import Newsletter from "@/components/Newsletter";
import { useLanguage } from "@/components/LanguageProvider";
import { images } from "@/lib/content";

export default function HomeView() {
  const { t } = useLanguage();
  const featured = t.collections.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-ink">
        <Image
          src={images.hero}
          alt="Tifa Fashion Fall/Winter editorial portrait"
          fill
          priority
          sizes="100vw"
          className="object-cover grayscale opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
          <p className="eyebrow mb-6 text-ivory/80">{t.hero.eyebrow}</p>
          <h1 className="max-w-3xl text-balance font-display text-5xl leading-[1.05] text-ivory md:text-7xl">
            {t.hero.titleLine1}
            <br />
            <span className="italic text-gold-soft">{t.hero.titleLine2}</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/75 md:text-base">
            {t.hero.body}
          </p>
          <Link
            href="/collection"
            className="mt-10 inline-flex items-center gap-3 border border-ivory/60 px-8 py-4 text-xs uppercase tracking-[0.25em] text-ivory transition-colors hover:border-gold-soft hover:text-gold-soft"
          >
            {t.hero.cta}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 py-14 md:grid-cols-4 md:px-10">
          {t.values.map((v) => (
            <div key={v.title}>
              <p className="font-display text-lg text-foreground">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured collection */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <RevealOnScroll className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">{t.edit.eyebrow}</p>
            <h2 className="max-w-xl text-balance font-display text-3xl text-foreground md:text-4xl">
              {t.edit.heading}
            </h2>
          </div>
          <Link
            href="/collection"
            className="eyebrow flex items-center gap-2 text-foreground hover:text-accent"
          >
            {t.edit.viewAll}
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
            <Image
              src={images.atelier}
              alt="A Tifa Fashion designer sketching in the atelier"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover grayscale"
            />
          </RevealOnScroll>
          <RevealOnScroll className="px-6 py-16 md:px-16 md:py-0">
            <p className="eyebrow mb-6 text-ivory/60">{t.storyTeaser.eyebrow}</p>
            <h2 className="text-balance font-display text-3xl leading-tight md:text-4xl">
              {t.storyTeaser.heading}
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/70">
              {t.storyTeaser.body}
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-gold-soft hover:text-gold"
            >
              {t.storyTeaser.cta}
              <ArrowRight size={16} />
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* Journal */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <RevealOnScroll className="mb-14">
          <p className="eyebrow mb-4">{t.journalSection.eyebrow}</p>
          <h2 className="max-w-xl text-balance font-display text-3xl text-foreground md:text-4xl">
            {t.journalSection.heading}
          </h2>
        </RevealOnScroll>

        <div className="grid gap-10 md:grid-cols-2">
          {t.journal.map((entry, i) => (
            <RevealOnScroll key={entry.id} delay={i * 0.1} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-6 font-display text-2xl text-foreground">{entry.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.excerpt}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <RevealOnScroll className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-4">{t.newsletterCta.eyebrow}</p>
              <h2 className="max-w-lg text-balance font-display text-3xl text-foreground md:text-4xl">
                {t.newsletterCta.heading}
              </h2>
            </div>
            <Newsletter />
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
