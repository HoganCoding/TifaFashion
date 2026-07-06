"use client";

import Image from "next/image";
import RevealOnScroll from "@/components/RevealOnScroll";
import { useLanguage } from "@/components/LanguageProvider";
import { images } from "@/lib/content";

export default function AboutView() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 md:pt-40">
      <section className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-4">{t.aboutPage.eyebrow}</p>
          <h1 className="text-balance font-display text-4xl leading-tight text-foreground md:text-6xl">
            {t.aboutPage.heading}
          </h1>
        </RevealOnScroll>
      </section>

      <RevealOnScroll className="relative mx-auto mt-16 aspect-[16/9] w-full max-w-6xl overflow-hidden md:mt-20">
        <Image
          src={images.aboutHero}
          alt="Fashion designers at work in the Tifa Fashion atelier"
          fill
          sizes="100vw"
          className="object-cover grayscale"
        />
      </RevealOnScroll>

      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:gap-20 md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-6">{t.aboutPage.beginningEyebrow}</p>
          <p className="font-display text-2xl leading-relaxed text-foreground md:text-3xl">
            {t.aboutPage.beginningQuote}
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {t.aboutPage.beginningBody1}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
            {t.aboutPage.beginningBody2}
          </p>
        </RevealOnScroll>
      </section>

      <section className="border-y border-border bg-charcoal py-24 text-ivory">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <RevealOnScroll>
            <p className="font-display text-3xl italic leading-relaxed md:text-4xl">
              {t.aboutPage.pullQuote}
            </p>
            <p className="eyebrow mt-8 text-ivory/60">{t.aboutPage.pullQuoteAttribution}</p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 md:px-10">
        <RevealOnScroll className="mb-14 text-center">
          <p className="eyebrow mb-4">{t.aboutPage.craftEyebrow}</p>
          <h2 className="font-display text-3xl text-foreground md:text-4xl">
            {t.aboutPage.craftHeading}
          </h2>
        </RevealOnScroll>

        <div className="grid gap-10 md:grid-cols-3">
          {t.aboutPage.craft.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.08} className="border-t border-border pt-6">
              <p className="font-display text-xl text-foreground">{item.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}
