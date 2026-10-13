import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE, siteUrl, pageMetadata } from "@/lib/site-config";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PostCard from "@/components/ui/PostCard";
import Eyebrow from "@/components/ui/Eyebrow";
import { getAllPosts } from "@/lib/blog-data";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing Blog: SEO, PPC and Social Media Tips",
  description: `Practical digital marketing guides on SEO, Google Ads, PPC, social media, content marketing, email and e-commerce from ${SITE.brandName}.`,
  path: "/blog",
});

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "PinexaDigital Blog",
  url: siteUrl("/blog"),
  description: `Practical digital marketing guides from ${SITE.brandName}: SEO, Google Ads and PPC, social media marketing, content marketing, email, web design and e-commerce growth for businesses worldwide.`,
  publisher: { "@id": `${siteUrl()}/#organization` },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <section className="bg-card pt-12 md:pt-20 pb-16 px-6 text-center border-b border-line">
        <div className="max-w-350 mx-auto">
          <Breadcrumb crumbs={[{ label: "Blog" }]} />
          <div className="flex justify-center"><Eyebrow className="mb-3">Blog</Eyebrow></div>
          <h1 className="display-xl text-title mb-4">Digital marketing insights for growing businesses.</h1>
          <p className="text-[18px] leading-7 text-prose max-w-lg mx-auto">
            Practical guides on SEO, PPC, social media, content marketing, email, web design, and e-commerce growth, written for business owners anywhere in the world.
          </p>
        </div>
      </section>

      <section className="bg-surface py-20 px-6">
        <div className="max-w-350 mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="bg-invert py-20 px-6 text-center">
        <div className="max-w-350 mx-auto">
          <h2 className="display-lg text-on-invert mb-4">Ready to apply these insights?</h2>
          <p className="text-[18px] text-[#888] mb-8">Let&apos;s talk about your project.</p>
          <Link href="/contact" className="h-12 px-8 inline-flex items-center gap-2 rounded-full bg-white text-[#171717] text-[16px] font-medium hover:bg-[#f0f0f0] transition-colors">
            Get a free quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
