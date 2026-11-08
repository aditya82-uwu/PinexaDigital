import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/site-config";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Eyebrow from "@/components/ui/Eyebrow";
import { industries } from "@/lib/industries-data";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing for Roofers, HVAC and Home Services",
  description:
    "Websites, local SEO and Google Ads for roofing, HVAC, plumbing, electrical, landscaping, cleaning, car wash and contractors. Fixed-price sites.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-card pt-12 md:pt-20 pb-16 px-6 text-center border-b border-line">
        <div className="max-w-350 mx-auto">
          <Breadcrumb crumbs={[{ label: "Industries" }]} />
          <div className="flex justify-center"><Eyebrow className="mb-3">Industries</Eyebrow></div>
          <h1 className="display-xl text-title mb-4">Digital marketing for trades and local service businesses.</h1>
          <p className="text-[18px] leading-7 text-prose max-w-2xl mx-auto">
            Roofers, HVAC, plumbers, electricians, landscapers, cleaners, car washes and contractors share one need: a fast site that turns local searches into calls. We build it, hand it over, and market it if you want us to.
          </p>
        </div>
      </section>

      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map(({ slug, name, blurb }) => (
            <Link key={slug} href={`/industries/${slug}`} className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-lg transition-shadow flex flex-col">
              <h2 className="display-sm text-title mb-2">{name}</h2>
              <p className="text-[14px] leading-6 text-prose mb-5 flex-1">{blurb}</p>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-link group-hover:gap-2.5 transition-all">
                See how we help <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-invert py-20 px-6 text-center">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-on-invert mb-4">Do not see your trade?</h2>
          <p className="text-[18px] text-[#888] mb-8 max-w-xl mx-auto">If you serve local customers by call or quote request, we can build and market for you.</p>
          <Link href="/contact" className="h-12 px-8 inline-flex items-center rounded-full bg-white text-[#171717] text-[16px] font-medium hover:bg-[#f0f0f0] transition-colors">
            Tell us about your business
          </Link>
        </div>
      </section>
    </>
  );
}
