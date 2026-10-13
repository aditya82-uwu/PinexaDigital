"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

type Status = "idle" | "sending" | "sent" | "error";

/** One-step audit request: website + email is all we need to start. Posts to the same /api/contact endpoint as the full form. */
export default function AuditRequestForm({ source = "home-hero" }: { source?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company_url) {
      setStatus("sent"); // honeypot
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.email.split("@")[0],
          email: data.email,
          company: data.site,
          service: "free-audit",
          message: `Free audit request for ${data.site}. Submitted from: ${source}.`,
          cameFrom: document.referrer || "Direct visit (no referrer)",
        }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur px-5 py-4 max-w-xl">
        <CheckCircle size={22} className="text-emerald-400 shrink-0" />
        <p className="text-[14px] leading-6 text-white">
          Got it. We will review your site and email your audit within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl">
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <input name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col sm:flex-row gap-2 p-2 rounded-3xl sm:rounded-full bg-white/10 border border-white/20 backdrop-blur">
        <input
          name="site" type="text" required placeholder="yourwebsite.com" aria-label="Your website"
          className="flex-1 min-w-0 h-12 px-5 rounded-full bg-white text-[15px] text-[#171717] placeholder:text-[#888] outline-none"
        />
        <input
          name="email" type="email" required placeholder="you@company.com" aria-label="Your email"
          className="flex-1 min-w-0 h-12 px-5 rounded-full bg-white text-[15px] text-[#171717] placeholder:text-[#888] outline-none"
        />
        <button
          type="submit" disabled={status === "sending"}
          className="h-12 px-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent-solid text-white text-[15px] font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
        >
          {status === "sending" ? "Sending..." : "Audit my site"} <ArrowRight size={16} />
        </button>
      </div>
      <p className="mt-3 text-[12px] text-white/60">
        {status === "error"
          ? "Something went wrong. Email sales@pinexadigital.com and we will do it manually."
          : "Free. No call needed. You get a written audit of your SEO, ads and tracking."}
      </p>
    </form>
  );
}
