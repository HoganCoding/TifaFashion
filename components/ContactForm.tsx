"use client";

import { FormEvent, useState } from "react";

const fieldClass =
  "w-full border-b border-line bg-transparent py-3 text-sm text-ink outline-none transition-colors placeholder:text-stone/60 focus:border-gold";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-line p-8">
        <p className="font-display text-2xl italic text-ink">
          Thank you for reaching out.
        </p>
        <p className="mt-3 text-sm text-stone">
          A member of our client relations team will be in touch within one
          business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow mb-2 block">
            Name
          </label>
          <input id="name" name="name" type="text" required className={fieldClass} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor="email" className="eyebrow mb-2 block">
            Email
          </label>
          <input id="email" name="email" type="email" required className={fieldClass} placeholder="jane@email.com" />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="eyebrow mb-2 block">
          Subject
        </label>
        <select id="subject" name="subject" className={fieldClass} defaultValue="General Inquiry">
          <option>General Inquiry</option>
          <option>Private Appointment</option>
          <option>Press &amp; Media</option>
          <option>Wholesale</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="eyebrow mb-2 block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={fieldClass}
          placeholder="Tell us how we can help..."
        />
      </div>

      <button
        type="submit"
        className="eyebrow border border-ink px-8 py-3 text-ink transition-colors hover:border-gold hover:text-gold"
      >
        Send Message
      </button>
    </form>
  );
}
