"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";

function Slider({
  label, value, min, max, step, format, onChange,
}: {
  label: string; value: number; min: number; max: number; step: number;
  format: (v: number) => string; onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-[13px] font-medium text-title">{label}</span>
        <span className="font-display font-bold text-[18px] text-title tabular-nums">{format(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer accent-accent-solid"
      />
    </label>
  );
}

const num = (n: number) => Math.round(n).toLocaleString("en-US");
const money = (n: number) => "$" + num(n);

export default function GrowthCalculator() {
  const [visitors, setVisitors] = useState(3000);
  const [conv, setConv] = useState(2);
  const [close, setClose] = useState(25);
  const [sale, setSale] = useState(1500);
  const [lift, setLift] = useState(40);

  const leads = visitors * (conv / 100);
  const customers = leads * (close / 100);
  const revenue = customers * sale;

  const newVisitors = visitors * (1 + lift / 100);
  const newLeads = newVisitors * ((conv * (1 + lift / 200)) / 100);
  const newRevenue = newLeads * (close / 100) * sale;
  const gain = newRevenue - revenue;

  const params = new URLSearchParams({
    service: "other",
    note: `Growth calculator: ${num(visitors)} visitors/mo, ${conv}% conversion, ${close}% close rate, ${money(sale)} average sale. Estimated extra revenue at +${lift}% traffic: ${money(gain)}/mo.`,
  });

  return (
    <section className="bg-card py-24 px-6 border-y border-line">
      <div className="max-w-350 mx-auto grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <Eyebrow className="mb-4">Growth calculator</Eyebrow>
          <h2 className="display-lg text-title mb-4">What is better marketing worth to you?</h2>
          <p className="text-prose text-[16px] leading-7 mb-8 max-w-lg">
            Put in your own numbers. See what happens to leads and revenue when traffic and conversion improve. It is an estimate, not a promise, and we will check it against your real analytics in the free audit.
          </p>
          <div className="space-y-6">
            <Slider label="Monthly website visitors" value={visitors} min={200} max={50000} step={100} format={num} onChange={setVisitors} />
            <Slider label="Visitors who inquire" value={conv} min={0.5} max={10} step={0.5} format={(v) => v + "%"} onChange={setConv} />
            <Slider label="Inquiries that become customers" value={close} min={5} max={80} step={5} format={(v) => v + "%"} onChange={setClose} />
            <Slider label="Average value of a sale" value={sale} min={50} max={20000} step={50} format={money} onChange={setSale} />
            <Slider label="Traffic increase from SEO and ads" value={lift} min={10} max={200} step={10} format={(v) => "+" + v + "%"} onChange={setLift} />
          </div>
        </div>

        <div className="lg:sticky lg:top-28 rounded-3xl bg-invert text-on-invert p-8 md:p-10 shadow-card-lg">
          <div className="grid grid-cols-2 gap-6 pb-8 border-b border-[#333]">
            <div>
              <p className="eyebrow text-[#777] mb-2">Today</p>
              <p className="font-display font-bold text-[32px] leading-none tabular-nums">{money(revenue)}</p>
              <p className="text-[13px] text-[#888] mt-2">{num(leads)} inquiries, {num(customers)} customers a month</p>
            </div>
            <div>
              <p className="eyebrow text-emerald-400 mb-2">With growth</p>
              <p className="font-display font-bold text-[32px] leading-none tabular-nums text-emerald-400">{money(newRevenue)}</p>
              <p className="text-[13px] text-[#888] mt-2">{num(newLeads)} inquiries, {num(newLeads * close / 100)} customers a month</p>
            </div>
          </div>
          <p className="pt-8 text-[14px] text-[#888]">Estimated extra revenue per month</p>
          <p className="font-display font-bold text-[56px] leading-tight tabular-nums mb-2">+{money(gain)}</p>
          <p className="text-[12px] leading-5 text-[#666] mb-8">
            Assumes traffic grows by the amount shown and conversion rate improves by half that amount. Illustrative only.
          </p>
          <Link
            href={`/contact?${params.toString()}`}
            className="h-12 px-7 inline-flex items-center gap-2 rounded-full bg-white text-[#171717] text-[15px] font-semibold hover:bg-[#f0f0f0] transition-colors"
          >
            Get a free audit with my numbers <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
