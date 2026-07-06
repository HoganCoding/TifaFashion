"use client";

import Link from "next/link";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./icons/SocialIcons";
import Newsletter from "./Newsletter";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <p className="font-display text-2xl tracking-[0.15em]">TIFA FASHION</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
            {t.footer.tagline}
          </p>
          <div className="mt-8">
            <p className="eyebrow mb-3 text-ivory/60">{t.footer.join}</p>
            <Newsletter dark />
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ivory/60">{t.footer.explore}</p>
          <ul className="space-y-3 text-sm text-ivory/80">
            <li><Link href="/collection" className="hover:text-gold-soft">{t.nav.collection}</Link></li>
            <li><Link href="/about" className="hover:text-gold-soft">{t.nav.story}</Link></li>
            <li><Link href="/contact" className="hover:text-gold-soft">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ivory/60">{t.footer.follow}</p>
          <div className="flex gap-4">
            <a href="#" aria-label="Instagram" className="text-ivory/80 hover:text-gold-soft">
              <InstagramIcon size={20} />
            </a>
            <a href="#" aria-label="Facebook" className="text-ivory/80 hover:text-gold-soft">
              <FacebookIcon size={20} />
            </a>
            <a href="#" aria-label="YouTube" className="text-ivory/80 hover:text-gold-soft">
              <YoutubeIcon size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-6 py-6 md:px-10">
        <p className="text-xs text-ivory/50">
          © {new Date().getFullYear()} Tifa Fashion. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
