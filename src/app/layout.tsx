import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE, siteUrl } from "@/lib/site-config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import StickyQuoteBar from "@/components/layout/StickyQuoteBar";
import ThemeProvider from "./ThemeProvider";
import Analytics from "@/components/layout/Analytics";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${SITE.brandName} | Digital Marketing Agency: SEO, PPC, Social Media`,
    template: `%s | ${SITE.brandName}`,
  },
  description: SITE.description,
  keywords: [
    "digital marketing agency",
    "digital marketing services",
    "SEO services",
    "SEO agency",
    "search engine optimization",
    "PPC management",
    "Google Ads management",
    "social media marketing",
    "content marketing",
    "email marketing",
    "marketing automation",
    "lead generation",
    "local SEO",
    "web design and development",
    "ecommerce marketing",
    "small business marketing",
    "PinexaDigital",
  ],
  authors: [{ name: SITE.brandName, url: siteUrl() }],
  creator: SITE.brandName,
  publisher: SITE.brandName,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["en_GB", "en_CA", "en_AU", "en_IN"],
    url: siteUrl(),
    siteName: SITE.brandName,
    title: `${SITE.brandName} | Digital Marketing Agency: SEO, PPC, Social Media`,
    description: SITE.description,
    images: [{ url: "/og", width: 1200, height: 630, alt: `${SITE.brandName} ${SITE.positioning}` }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@pinexadigital",
    title: `${SITE.brandName} | Digital Marketing Agency: SEO, PPC, Social Media`,
    description: SITE.description,
    images: ["/og"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: { canonical: siteUrl() },
  verification: {
    google: "vC6GILrYuOPS48p8dTs985v-muH8FNf-BE4hSIWRc60",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl()}/#website`,
      url: siteUrl(),
      name: SITE.brandName,
      publisher: { "@id": `${siteUrl()}/#organization` },
    },
    {
      /* Organization (not ProfessionalService/LocalBusiness): PinexaDigital is a remote
         agency with no physical address or defined local service area, so a LocalBusiness
         subtype would misrepresent the business to search engines. */
      "@type": "Organization",
      "@id": `${siteUrl()}/#organization`,
      name: SITE.brandName,
      url: siteUrl(),
      description: SITE.description,
      email: SITE.emailContact,
      areaServed: SITE.markets.map((name) => ({ "@type": name === "Europe" ? "Continent" : "Country", name })),
      serviceType: [
        "Digital Marketing",
        "Search Engine Optimization",
        "PPC and Paid Advertising",
        "Social Media Marketing",
        "Content Marketing",
        "Email Marketing and Marketing Automation",
        "Web Design and Development",
        "E-commerce Marketing",
        "Website Maintenance",
      ],
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl()}/logo.png`,
        width: 512,
        height: 512,
      },
      sameAs: [
        ...SITE.socials.map((s) => s.href),
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        contactType: "sales",
        areaServed: ["US", "GB", "CA", "AU", "AE", "IN", "EU"],
        availableLanguage: ["English"],
        email: SITE.emailContact,
      },
      // aggregateRating and review removed until we have real, verifiable client reviews.
      // Fabricated review schema violates Google's structured data policy and FTC endorsement guides.
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex flex-col min-h-screen antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-title focus:shadow-card-lg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
          <StickyQuoteBar />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
