import Link from "next/link";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./icons/SocialIcons";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <p className="font-display text-2xl tracking-[0.15em]">TIFA FASHION</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
            Timeless silhouettes, ethically sourced fabrics, and limited-edition
            craftsmanship for the modern connoisseur.
          </p>
          <div className="mt-8">
            <p className="eyebrow mb-3 text-ivory/60">Join the house</p>
            <Newsletter dark />
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ivory/60">Explore</p>
          <ul className="space-y-3 text-sm text-ivory/80">
            <li><Link href="/collection" className="hover:text-gold-soft">Collection</Link></li>
            <li><Link href="/about" className="hover:text-gold-soft">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-gold-soft">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ivory/60">Follow</p>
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
          © {new Date().getFullYear()} Tifa Fashion. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
