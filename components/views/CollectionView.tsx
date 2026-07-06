"use client";

import CollectionGrid from "@/components/CollectionGrid";
import RevealOnScroll from "@/components/RevealOnScroll";
import { useLanguage } from "@/components/LanguageProvider";

export default function CollectionView() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-4">{t.collectionPage.eyebrow}</p>
          <h1 className="max-w-2xl text-balance font-display text-4xl text-foreground md:text-6xl">
            {t.collectionPage.heading}
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
            {t.collectionPage.body}
          </p>
        </RevealOnScroll>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <CollectionGrid looks={t.collections} allLabel={t.collectionPage.all} />
      </section>
    </div>
  );
}
