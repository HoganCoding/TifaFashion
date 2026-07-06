"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import ContactForm from "@/components/ContactForm";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactView() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-4">{t.contactPage.eyebrow}</p>
          <h1 className="max-w-2xl text-balance font-display text-4xl text-foreground md:text-6xl">
            {t.contactPage.heading}
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
            {t.contactPage.body}
          </p>
        </RevealOnScroll>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:grid-cols-[1fr_1fr] md:px-10">
        <RevealOnScroll>
          <ContactForm />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <p className="eyebrow mb-6">{t.contactPage.boutiquesHeading}</p>
          <ul className="space-y-8">
            {t.boutiques.map((b) => (
              <li key={b.city} className="border-t border-border pt-5">
                <p className="font-display text-xl text-foreground">{b.city}</p>
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  {b.address}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <Mail size={16} /> concierge@tifafashion.com
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} /> +39 02 0000 0000
            </p>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
