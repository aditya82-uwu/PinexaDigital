"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="py-32 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="display-md text-title mb-4">Something went wrong.</h1>
        <p className="text-[15px] leading-7 text-prose mb-8">
          An unexpected error occurred. Try again, or contact us if it keeps happening.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="h-12 px-6 flex items-center rounded-full bg-invert text-on-invert text-[15px] font-medium cursor-pointer"
          >
            Try again
          </button>
          <Link href="/contact" className="h-12 px-6 flex items-center rounded-full border border-line text-title text-[15px] font-medium">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
