"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "./LanguageProvider";

const fieldClass =
  "w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent";

export default function ContactForm() {
  const { t } = useLanguage();
  const form = t.contactPage.form;
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-border p-8">
        <p className="font-display text-2xl italic text-foreground">{form.thanksTitle}</p>
        <p className="mt-3 text-sm text-muted-foreground">{form.thanksBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow mb-2 block">
            {form.name}
          </label>
          <input id="name" name="name" type="text" required className={fieldClass} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor="email" className="eyebrow mb-2 block">
            {form.email}
          </label>
          <input id="email" name="email" type="email" required className={fieldClass} placeholder="jane@email.com" />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="eyebrow mb-2 block">
          {form.subject}
        </label>
        <select id="subject" name="subject" className={fieldClass} defaultValue={form.subjectOptions[0]}>
          {form.subjectOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="eyebrow mb-2 block">
          {form.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={fieldClass}
          placeholder={form.messagePlaceholder}
        />
      </div>

      <button
        type="submit"
        className="eyebrow border border-foreground px-8 py-3 text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        {form.submit}
      </button>
    </form>
  );
}
