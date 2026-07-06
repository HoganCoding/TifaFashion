"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div className={`flex items-center text-xs font-medium tracking-wide ${className}`}>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={locale === "en" ? "text-accent" : "opacity-50 hover:opacity-80"}
      >
        EN
      </button>
      <span className="mx-1.5 opacity-40">/</span>
      <button
        type="button"
        onClick={() => setLocale("vi")}
        aria-pressed={locale === "vi"}
        className={locale === "vi" ? "text-accent" : "opacity-50 hover:opacity-80"}
      >
        VI
      </button>
    </div>
  );
}
