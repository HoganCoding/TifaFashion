import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import ContactForm from "@/components/ContactForm";
import { boutiques } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a private appointment or reach the Tifa Fashion team. Boutiques in Milan, Paris, and Ho Chi Minh City.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <RevealOnScroll>
          <p className="eyebrow mb-4">Get in Touch</p>
          <h1 className="max-w-2xl text-balance font-display text-4xl text-ink md:text-6xl">
            Request a Private Appointment
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-stone md:text-base">
            Whether you have a question about a piece or wish to visit one
            of our ateliers, our client relations team responds within one
            business day.
          </p>
        </RevealOnScroll>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:grid-cols-[1fr_1fr] md:px-10">
        <RevealOnScroll>
          <ContactForm />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <p className="eyebrow mb-6">Our Boutiques</p>
          <ul className="space-y-8">
            {boutiques.map((b) => (
              <li key={b.city} className="border-t border-line pt-5">
                <p className="font-display text-xl text-ink">{b.city}</p>
                <p className="mt-2 flex items-start gap-2 text-sm text-stone">
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  {b.address}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-3 border-t border-line pt-6 text-sm text-stone">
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
