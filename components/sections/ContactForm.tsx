"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Status = { type: "idle" | "ok" | "bad"; message: string };
const initialStatus: Status = { type: "idle", message: "" };

// Replace with your real Web3Forms access key (https://web3forms.com).
const WEB3FORMS_ACCESS_KEY = "YOUR-WEB3FORMS-ACCESS-KEY";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClass =
  "w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-base text-ink focus:border-forest focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/15 aria-[invalid=true]:border-produce-tomato";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>(initialStatus);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(initialStatus);
    const form = e.currentTarget;
    const data = new FormData(form);
    if ((data.get("botcheck") as string)?.length) return;

    const name = (data.get("name") as string).trim();
    const email = (data.get("email") as string).trim();
    const message = (data.get("message") as string).trim();
    const next = { name: !name, email: !EMAIL_RE.test(email), message: !message };
    setErrors(next);

    if (next.name || next.email || next.message) {
      setStatus({ type: "bad", message: "Please fix the highlighted fields and try again." });
      return;
    }

    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json: { success?: boolean } = await res.json().catch(() => ({}));
      if (json.success) {
        form.reset();
        setErrors({});
        setStatus({ type: "ok", message: "Thanks! Your message is on its way — we'll reply soon." });
      } else {
        setStatus({ type: "bad", message: "Sorry, something went wrong. Please call us on (02) 9822 0000." });
      }
    } catch {
      setStatus({ type: "bad", message: "Couldn't send right now. Please call us on (02) 9822 0000." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card mx-auto max-w-2xl p-6 sm:p-9">
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="subject" value="New enquiry from Casula Central Fresh website" />
      <input type="hidden" name="from_name" value="Casula Central Fresh website" />
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-bold">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" required aria-required="true"
            aria-invalid={errors.name || undefined} aria-describedby={errors.name ? "name-err" : undefined} className={fieldClass} />
          {errors.name && <p id="name-err" className="mt-1.5 text-sm font-semibold text-produce-tomato">Please tell us your name.</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-bold">
            Email <span className="font-medium text-ink-soft">so we can reply</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required aria-required="true"
            aria-invalid={errors.email || undefined} aria-describedby={errors.email ? "email-err" : undefined} className={fieldClass} />
          {errors.email && <p id="email-err" className="mt-1.5 text-sm font-semibold text-produce-tomato">Please enter a valid email address.</p>}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="topic" className="mb-1.5 block text-sm font-bold">What&apos;s it about?</label>
        <select id="topic" name="topic" defaultValue="General enquiry" className={fieldClass}>
          <option>General enquiry</option>
          <option>A specific product</option>
          <option>Bulk / wholesale order</option>
          <option>Event platters &amp; boxes</option>
          <option>Feedback</option>
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-sm font-bold">Your message</label>
        <textarea id="message" name="message" rows={4} required aria-required="true"
          aria-invalid={errors.message || undefined} aria-describedby={errors.message ? "message-err" : undefined} className={fieldClass} />
        {errors.message && <p id="message-err" className="mt-1.5 text-sm font-semibold text-produce-tomato">Please add a short message.</p>}
      </div>

      <button type="submit" disabled={sending} className="btn btn-primary mt-6 w-full disabled:opacity-70">
        {sending ? "Sending…" : "Send enquiry"}
      </button>

      {status.type !== "idle" && (
        <p role="status" aria-live="polite"
          className={cn("mt-4 font-bold", status.type === "ok" ? "text-forest" : "text-produce-tomato")}>
          {status.message}
        </p>
      )}
    </form>
  );
}
