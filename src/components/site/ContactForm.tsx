"use client";

import { useState, type FormEvent } from "react";
import { businessTypes, spendRanges } from "@/data/content";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "h-12 w-full rounded-2xl border border-line bg-bg px-4 text-sm text-fg outline-none placeholder:text-muted focus:border-accent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setStatus("error");
        setError(payload?.error ?? "Something went wrong. Email faisal@brandflux.io instead.");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Email faisal@brandflux.io instead.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-[28px] border border-line bg-surface p-8">
        <p className="font-display text-2xl font-semibold">Thanks. The audit request is in.</p>
        <p className="mt-3 leading-relaxed text-muted">
          I’ll reply from faisal@brandflux.io. If you’d rather talk first, the strategy-call button is still on this page.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[28px] border border-line bg-surface p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold">Request your free audit</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block text-soft">Your name</span>
          <input name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-soft">Email</span>
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="mt-4 block text-sm">
        <span className="mb-2 block text-soft">Website <span className="text-muted">(optional)</span></span>
        <input name="website" type="text" inputMode="url" autoComplete="url" placeholder="https://" className={inputClass} />
      </label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block text-soft">Your business</span>
          <select name="businessType" required defaultValue="Online store" className={inputClass}>
            {businessTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-soft">Monthly ad spend</span>
          <select name="spend" required defaultValue="Not running ads yet" className={inputClass}>
            {spendRanges.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm">
        <span className="mb-2 block text-soft">What’s going on with your ads?</span>
        <textarea name="message" required rows={5} className={`${inputClass} h-auto py-3`} />
      </label>
      {status === "error" && <p className="mt-4 text-sm text-accent">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 h-12 w-full rounded-full bg-accent text-sm font-medium text-bg transition-colors hover:bg-fg disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request my free audit"}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        I’ll reply from faisal@brandflux.io. Your details are never shared.
      </p>
    </form>
  );
}
