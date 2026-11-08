"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { industries } from "@/lib/industries-data";
import { Send, CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";

type Status = "idle" | "sending" | "sent" | "error";

const inputCls =
  "w-full h-11 px-3 text-[14px] text-title bg-card border border-line rounded-lg outline-none focus:border-prose transition-colors placeholder:text-faint";

const serviceOptions = [
  { value: "seo", label: "SEO" },
  { value: "paid-advertising", label: "PPC and Google Ads" },
  { value: "social-media-marketing", label: "Social media" },
  { value: "content-marketing", label: "Content marketing" },
  { value: "crm-automation", label: "Email and automation" },
  { value: "web-design", label: "Web design" },
  { value: "ecommerce", label: "E-commerce growth" },
  { value: "maintenance", label: "Website care" },
  { value: "other", label: "Not sure yet" },
];

const budgetOptions = [
  { value: "under-1k", label: "Under $1,000" },
  { value: "1k-3k", label: "$1,000 to $3,000" },
  { value: "3k-10k", label: "$3,000 to $10,000" },
  { value: "10k-plus", label: "$10,000+" },
];

const stepTitles = ["What do you need?", "Your goals", "Where do we reply?"];

export default function ContactForm() {
  const params = useSearchParams();
  const presetService = params.get("service") ?? "";
  const presetNote = params.get("note") ?? "";

  const [status, setStatus] = useState<Status>("idle");
  const [step, setStep] = useState(presetService ? 1 : 0);
  const [service, setService] = useState(presetService);
  const [budget, setBudget] = useState("");
  const [market, setMarket] = useState("");
  const [industry, setIndustry] = useState(params.get("industry") ?? "");
  const [message, setMessage] = useState(presetNote);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [honeypot, setHoneypot] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    if (honeypot) {
      setStatus("sent"); // bots: pretend success so they do not retry
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, email, company, service, budget, industry,
          message: market ? `${message}\n\nTarget market: ${market}` : message,
          cameFrom: document.referrer || "Direct visit (no referrer)",
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-card rounded-xl p-10 shadow-card-lg flex flex-col items-center justify-center text-center min-h-105 gap-4">
        <CheckCircle size={40} className="text-emerald-500" />
        <h2 className="display-md text-title">Message sent!</h2>
        <p className="text-[14px] text-prose max-w-xs">
          We will reply within 24 hours, starting with a quick look at your site so the first answer is useful.
        </p>
      </div>
    );
  }

  const canContinue = step === 0 ? Boolean(service) : step === 1 ? message.trim().length > 0 : true;

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 sm:p-8 shadow-card-lg flex flex-col gap-5">
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Leave this field empty
          <input name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      {/* Progress */}
      <div>
        <div className="flex gap-2 mb-3" aria-hidden="true">
          {stepTitles.map((t, i) => (
            <span key={t} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-accent-solid" : "bg-line"}`} />
          ))}
        </div>
        <p className="text-[12px] text-faint">Step {step + 1} of {stepTitles.length}</p>
        <h2 className="display-sm text-title">{stepTitles[step]}</h2>
      </div>

      {step === 0 && (
        <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Service needed">
          {serviceOptions.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={service === o.value}
              onClick={() => { setService(o.value); setStep(1); }}
              className={`text-left px-4 py-3.5 rounded-xl border text-[14px] font-medium transition-colors cursor-pointer ${
                service === o.value
                  ? "border-accent-solid bg-accent-solid/8 text-accent-solid"
                  : "border-line text-title hover:border-accent-solid/50"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <>
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-medium text-title">Monthly or project budget (USD)</span>
            <div className="flex flex-wrap gap-2">
              {budgetOptions.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => setBudget(budget === o.value ? "" : o.value)}
                  aria-pressed={budget === o.value}
                  className={`px-4 h-10 rounded-full border text-[13px] font-medium transition-colors cursor-pointer ${
                    budget === o.value ? "border-accent-solid bg-accent-solid text-white" : "border-line text-prose hover:border-accent-solid/50"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="industry" className="text-[13px] font-medium text-title">Type of business</label>
            <select id="industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className={`${inputCls} cursor-pointer`}>
              <option value="">Select one...</option>
              {industries.map((i) => (<option key={i.slug} value={i.slug}>{i.name}</option>))}
              <option value="other">Something else</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="market" className="text-[13px] font-medium text-title">Which countries do you sell in?</label>
            <input id="market" value={market} onChange={(e) => setMarket(e.target.value)} placeholder="e.g. UK and UAE" className={inputCls} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-[13px] font-medium text-title">What result would make this worth it?</label>
            <textarea
              id="message" required rows={4} value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. 30 qualified inquiries a month, or doubling online orders"
              className="w-full px-3 py-2.5 text-[14px] text-title bg-card border border-line rounded-lg outline-none focus:border-prose transition-colors placeholder:text-faint resize-none"
            />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-[13px] font-medium text-title">Name</label>
              <input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" className={inputCls} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-[13px] font-medium text-title">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@company.com" className={inputCls} />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="company" className="text-[13px] font-medium text-title">Company or website</label>
            <input id="company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Acme Inc. / acme.com" className={inputCls} />
          </div>
          {status === "error" && (
            <p className="text-[13px] text-red-500">
              Something went wrong. Please email us at{" "}
              <a href="mailto:sales@pinexadigital.com" className="underline">sales@pinexadigital.com</a>
            </p>
          )}
        </>
      )}

      {step > 0 && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="h-12 px-5 inline-flex items-center gap-2 rounded-full border border-line text-[14px] font-medium text-prose hover:text-title cursor-pointer"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <button
            type="submit"
            disabled={status === "sending" || !canContinue}
            className="h-12 flex-1 flex items-center justify-center gap-2 rounded-full bg-accent-solid text-white text-[15px] font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
          >
            {step < 2 ? (<>Continue <ArrowRight size={15} /></>) : (<><Send size={15} />{status === "sending" ? "Sending..." : "Send message"}</>)}
          </button>
        </div>
      )}
    </form>
  );
}
