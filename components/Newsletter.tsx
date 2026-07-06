"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function Newsletter({ dark = false }: { dark?: boolean }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitted");
  }

  const base = dark ? "text-ivory" : "text-foreground";

  return (
    <div>
      {status === "submitted" ? (
        <p className={`font-display text-lg italic ${base}`}>{t.newsletter.thanks}</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">
            {t.newsletter.placeholder}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder={t.newsletter.placeholder}
            className={`w-full flex-1 border-b bg-transparent px-1 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent ${
              dark ? "border-ivory/30 text-ivory" : "border-border text-foreground"
            }`}
          />
          <button
            type="submit"
            className={`eyebrow shrink-0 border px-6 py-2 transition-colors ${
              dark
                ? "border-ivory/40 text-ivory hover:border-gold-soft hover:text-gold-soft"
                : "border-foreground text-foreground hover:border-accent hover:text-accent"
            }`}
          >
            {t.newsletter.button}
          </button>
        </form>
      )}
    </div>
  );
}
