"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";

  const links = [
    { href: "/collection", label: t.nav.collection },
    { href: "/about", label: t.nav.story },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className={`font-display text-xl tracking-[0.15em] transition-colors ${
            solid ? "text-foreground" : "text-ivory"
          }`}
          onClick={() => setOpen(false)}
        >
          TIFA
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`eyebrow transition-colors hover:text-accent ${
                solid ? "text-muted-foreground" : "text-ivory/90"
              } ${pathname === link.href ? "text-accent" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={`hidden items-center gap-5 md:flex ${solid ? "text-foreground" : "text-ivory"}`}>
          <LanguageToggle />
          <ThemeToggle className="transition-colors hover:text-accent" />
        </div>

        <button
          type="button"
          className={`md:hidden ${solid ? "text-foreground" : "text-ivory"}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border bg-background px-6 py-6 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-accent"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex items-center gap-6 border-t border-border pt-4 text-foreground">
            <LanguageToggle />
            <ThemeToggle className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-accent" />
          </div>
        </nav>
      )}
    </header>
  );
}
