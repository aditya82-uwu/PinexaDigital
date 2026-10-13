import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-[13px] font-mono uppercase tracking-wider text-faint mb-4">404</p>
        <h1 className="display-md text-title mb-4">This page doesn&apos;t exist.</h1>
        <p className="text-[15px] leading-7 text-prose mb-8">
          The link may be broken or the page may have moved. Try one of these instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="h-12 px-6 flex items-center rounded-full bg-invert text-on-invert text-[15px] font-medium">
            Back to home
          </Link>
          <Link href="/blog" className="h-12 px-6 flex items-center rounded-full border border-line text-title text-[15px] font-medium">
            Read the blog
          </Link>
          <Link href="/contact" className="h-12 px-6 flex items-center rounded-full border border-line text-title text-[15px] font-medium">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
