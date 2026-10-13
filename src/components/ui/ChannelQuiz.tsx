"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { services } from "@/lib/services-data";

type Q = { id: string; question: string; options: { label: string; score: Record<string, number> }[] };

const questions: Q[] = [
  {
    id: "goal",
    question: "What do you need most right now?",
    options: [
      { label: "Leads this month", score: { "paid-advertising": 3, "web-design": 1, "crm-automation": 1 } },
      { label: "Steady traffic that lasts", score: { seo: 3, "content-marketing": 2 } },
      { label: "More online store sales", score: { ecommerce: 3, "paid-advertising": 1, "crm-automation": 1 } },
      { label: "Brand awareness and an audience", score: { "social-media-marketing": 3, "content-marketing": 1 } },
    ],
  },
  {
    id: "type",
    question: "How do customers buy from you?",
    options: [
      { label: "Locally, by call or visit", score: { seo: 2, "paid-advertising": 1 } },
      { label: "Online store", score: { ecommerce: 2, "crm-automation": 1 } },
      { label: "B2B, long sales cycle", score: { "content-marketing": 2, "crm-automation": 1, seo: 1 } },
      { label: "Services, by inquiry", score: { seo: 1, "paid-advertising": 1, "web-design": 1 } },
    ],
  },
  {
    id: "problem",
    question: "What is holding you back?",
    options: [
      { label: "People cannot find us", score: { seo: 3, "content-marketing": 1 } },
      { label: "Visitors do not inquire", score: { "web-design": 3 } },
      { label: "Leads go cold after the first contact", score: { "crm-automation": 3 } },
      { label: "Our ads cost too much", score: { "paid-advertising": 2, "web-design": 2 } },
    ],
  },
];

export default function ChannelQuiz() {
  const [step, setStep] = useState(0);
  const [totals, setTotals] = useState<Record<string, number>>({});

  const done = step >= questions.length;
  const ranked = Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([slug]) => services.find((s) => s.slug === slug)!)
    .filter(Boolean);

  function pick(score: Record<string, number>) {
    setTotals((t) => {
      const next = { ...t };
      for (const [k, v] of Object.entries(score)) next[k] = (next[k] ?? 0) + v;
      return next;
    });
    setStep((s) => s + 1);
  }

  function reset() {
    setStep(0);
    setTotals({});
  }

  return (
    <section className="bg-card py-16 px-6 border-b border-line">
      <div className="max-w-195 mx-auto">
        <Eyebrow className="mb-3">Find your starting point</Eyebrow>
        <h2 className="display-lg text-title mb-6">Not sure which service you need?</h2>

        <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-card">
          {!done ? (
            <>
              <div className="flex items-center gap-2 mb-5" aria-hidden="true">
                {questions.map((q, i) => (
                  <span key={q.id} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-accent-solid" : "bg-line"}`} />
                ))}
              </div>
              <p className="text-[12px] text-faint mb-1">Question {step + 1} of {questions.length}</p>
              <h3 className="display-sm text-title mb-5">{questions[step].question}</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {questions[step].options.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => pick(o.score)}
                    className="text-left px-5 py-4 rounded-xl border border-line bg-card text-[15px] font-medium text-title hover:border-accent-solid hover:bg-accent-solid/5 transition-colors cursor-pointer"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="eyebrow mb-3">Your best starting point</p>
              <div className="space-y-3 mb-6">
                {ranked.map((s, i) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    className="flex items-center justify-between gap-4 rounded-xl border border-line bg-card px-5 py-4 hover:border-accent-solid transition-colors"
                  >
                    <div>
                      <p className="text-[12px] text-faint mb-0.5">{i === 0 ? "Start here" : "Then add"}</p>
                      <p className="text-[16px] font-semibold text-title">{s.navTitle}</p>
                      <p className="text-[13px] text-prose mt-1">{s.shortDesc}</p>
                    </div>
                    <ArrowRight size={16} className="text-link shrink-0" />
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?service=${ranked[0]?.slug ?? "other"}`}
                  className="h-12 px-7 inline-flex items-center gap-2 rounded-full bg-accent-solid text-white text-[15px] font-semibold hover:opacity-90 transition-opacity"
                >
                  Get a free audit for this <ArrowRight size={16} />
                </Link>
                <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-[13px] text-faint hover:text-title cursor-pointer">
                  <RotateCcw size={13} /> Start over
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
