"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";

type Item = { id: string; label: string; note: string; price?: number; period?: "once" | "month" };

const websites: Item[] = [
  { id: "none", label: "No website needed", note: "I already have one" },
  { id: "starter", label: "Starter website", note: "Up to 5 pages, 2 weeks", price: 299, period: "once" },
  { id: "growth", label: "Growth website", note: "Up to 12 pages, blog, advanced SEO, 3 weeks", price: 499, period: "once" },
];

const fixedAddons: Item[] = [
  { id: "automation", label: "Automation setup", note: "One workflow, from", price: 200, period: "once" },
  { id: "care", label: "Website care, Basic plan", note: "Updates, backups, monitoring", price: 97, period: "month" },
];

const scoped: Item[] = [
  { id: "seo", label: "SEO", note: "Technical, content, links, local" },
  { id: "ppc", label: "PPC and Google Ads", note: "Management fee, ad spend paid to platforms" },
  { id: "social", label: "Social media", note: "Strategy, content, community" },
  { id: "content", label: "Content marketing", note: "Articles, pages, lead magnets" },
  { id: "email", label: "Email marketing", note: "Campaigns and flows" },
  { id: "ecom", label: "E-commerce growth", note: "Product SEO, shopping ads, CRO" },
];

const usd = (n: number) => "$" + n.toLocaleString("en-US");

export default function PlanBuilder() {
  const [site, setSite] = useState("none");
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const chosen = [
    ...websites.filter((w) => w.id === site && w.price),
    ...fixedAddons.filter((a) => picked.includes(a.id)),
  ];
  const once = chosen.filter((c) => c.period === "once").reduce((n, c) => n + (c.price ?? 0), 0);
  const monthly = chosen.filter((c) => c.period === "month").reduce((n, c) => n + (c.price ?? 0), 0);
  const scopedPicked = scoped.filter((s) => picked.includes(s.id));
  const nothing = chosen.length === 0 && scopedPicked.length === 0;

  const summary = [
    ...chosen.map((c) => `${c.label} (${usd(c.price ?? 0)}${c.period === "month" ? "/mo" : ""})`),
    ...scopedPicked.map((s) => `${s.label} (to be scoped)`),
  ].join(", ");
  const href = `/contact?service=other&note=${encodeURIComponent(`Plan builder selection: ${summary || "not sure yet"}.`)}`;

  const chip = (active: boolean) =>
    `text-left rounded-xl border px-4 py-3.5 transition-colors cursor-pointer ${
      active ? "border-accent-solid bg-accent-solid/8" : "border-line bg-card hover:border-accent-solid/50"
    }`;

  return (
    <section className="bg-card py-20 px-6 border-b border-line">
      <div className="max-w-350 mx-auto grid lg:grid-cols-[1fr_380px] gap-10 items-start">
        <div className="space-y-10">
          <div>
            <Eyebrow className="mb-3">Build your plan</Eyebrow>
            <h2 className="display-lg text-title mb-2">Pick what you need. See what it costs.</h2>
            <p className="text-prose text-[15px] leading-7 max-w-xl">
              Fixed prices are shown as fixed. Anything that depends on your market and competition is marked to be scoped, so we never guess a number for you.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-3">1. Website</p>
            <div className="grid sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Website package">
              {websites.map((w) => (
                <button key={w.id} type="button" role="radio" aria-checked={site === w.id} onClick={() => setSite(w.id)} className={chip(site === w.id)}>
                  <span className="block text-[15px] font-semibold text-title">{w.label}</span>
                  <span className="block text-[12px] text-prose mt-0.5">{w.note}</span>
                  {w.price && <span className="block text-[14px] font-bold text-accent-solid mt-2">{usd(w.price)} one-time</span>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-3">2. Fixed-price add-ons</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {fixedAddons.map((a) => (
                <button key={a.id} type="button" aria-pressed={picked.includes(a.id)} onClick={() => toggle(a.id)} className={chip(picked.includes(a.id))}>
                  <span className="block text-[15px] font-semibold text-title">{a.label}</span>
                  <span className="block text-[12px] text-prose mt-0.5">{a.note}</span>
                  <span className="block text-[14px] font-bold text-accent-solid mt-2">
                    {usd(a.price ?? 0)}{a.period === "month" ? " per month" : " one-time"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-3">3. Monthly marketing (quoted after a free audit)</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {scoped.map((s) => (
                <button key={s.id} type="button" aria-pressed={picked.includes(s.id)} onClick={() => toggle(s.id)} className={chip(picked.includes(s.id))}>
                  <span className="block text-[15px] font-semibold text-title">{s.label}</span>
                  <span className="block text-[12px] text-prose mt-0.5">{s.note}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 rounded-2xl bg-invert text-on-invert p-8 shadow-card-lg">
          <p className="eyebrow text-[#777] mb-4">Your plan</p>
          {nothing ? (
            <p className="text-[14px] leading-6 text-[#888] mb-6">Choose a website package or a service to see your plan here.</p>
          ) : (
            <>
              <ul className="space-y-2.5 mb-6">
                {chosen.map((c) => (
                  <li key={c.id} className="flex items-start justify-between gap-3 text-[14px]">
                    <span className="flex gap-2"><Check size={14} className="text-emerald-400 mt-1 shrink-0" />{c.label}</span>
                    <span className="tabular-nums text-[#ccc]">{usd(c.price ?? 0)}{c.period === "month" ? "/mo" : ""}</span>
                  </li>
                ))}
                {scopedPicked.map((s) => (
                  <li key={s.id} className="flex items-start justify-between gap-3 text-[14px]">
                    <span className="flex gap-2"><Check size={14} className="text-emerald-400 mt-1 shrink-0" />{s.label}</span>
                    <span className="text-[#888] text-[12px] mt-0.5">to be scoped</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-[#333] pt-5 mb-6 space-y-1">
                <p className="text-[13px] text-[#888]">Fixed one-time total</p>
                <p className="font-display font-bold text-[36px] leading-none tabular-nums">{usd(once)}</p>
                {monthly > 0 && <p className="text-[14px] text-[#ccc] pt-2">+ {usd(monthly)} per month</p>}
                {scopedPicked.length > 0 && <p className="text-[13px] text-[#888] pt-1">+ monthly marketing fee, fixed quote after your audit</p>}
              </div>
            </>
          )}
          <Link href={href} className="h-12 w-full flex items-center justify-center gap-2 rounded-full bg-white text-[#171717] text-[15px] font-semibold hover:bg-[#f0f0f0] transition-colors">
            {nothing ? "Talk to us instead" : "Request this plan"} <ArrowRight size={16} />
          </Link>
        </aside>
      </div>
    </section>
  );
}
