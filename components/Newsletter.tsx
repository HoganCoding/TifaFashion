"use client";

import { FormEvent, useState } from "react";

export default function Newsletter({ dark = false }: { dark?: boolean }) {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitted");
  }

  const base = dark ? "text-ivory" : "text-ink";

  return (
    <div>
      {status === "submitted" ? (
        <p className={`font-display text-lg italic ${base}`}>
          Thank you — welcome to the house of Tifa.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Your email address"
            className={`w-full flex-1 border-b bg-transparent px-1 py-2 text-sm outline-none transition-colors placeholder:text-stone/70 focus:border-gold ${
              dark ? "border-ivory/30 text-ivory" : "border-line text-ink"
            }`}
          />
          <button
            type="submit"
            className={`eyebrow shrink-0 border px-6 py-2 transition-colors ${
              dark
                ? "border-ivory/40 text-ivory hover:border-gold-soft hover:text-gold-soft"
                : "border-ink text-ink hover:border-gold hover:text-gold"
            }`}
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
