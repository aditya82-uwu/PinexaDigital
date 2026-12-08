import type { FAQItem } from "@/lib/faq-schema";

export interface Industry {
  slug: string;
  /** Short label, e.g. "Roofing companies". */
  name: string;
  /** Singular noun for sentences, e.g. "roofer". */
  customerNoun: string;
  blurb: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Searches this industry's customers actually type. */
  searches: string[];
  /** Why timing and intent matter for this trade. */
  buyingMoment: string;
  /** What the website for this industry needs. */
  siteMustHaves: { title: string; desc: string }[];
  /** Which broad services matter most, and why, for this industry. */
  channelMix: { service: string; href: string; why: string }[];
  faqs: FAQItem[];
  /** Existing blog slugs to surface as supporting reading. */
  relatedPosts: string[];
}

export const industries: Industry[] = [
  {
    slug: "roofing",
    name: "Roofing companies",
    customerNoun: "roofer",
    blurb: "Storm-season leads, financing, and trust signals that win the estimate.",
    metaTitle: "Digital Marketing and Websites for Roofing Companies",
    metaDescription:
      "Roofing company websites, SEO and Google Ads that turn storm searches into booked estimates. Fixed-price build, handed over to you, no database to maintain.",
    h1: "Digital marketing and websites for roofing companies.",
    intro:
      "Roofing buyers search in a hurry after a leak or a storm, then compare two or three companies before calling one. We build the site that looks like the safe choice and the SEO and ads that put you in front of them first.",
    searches: [
      "roof repair near me",
      "roofing contractor in [city]",
      "storm damage roof repair",
      "roof replacement cost",
      "emergency roof leak repair",
    ],
    buyingMoment:
      "Demand spikes after storms and hail, and a lot of it is urgent. The company that answers first, looks licensed and insured, and makes the estimate request easy usually wins the job.",
    siteMustHaves: [
      { title: "Estimate request above the fold", desc: "A short form and a tap-to-call number on every page, because most roofing searches happen on a phone." },
      { title: "License, insurance and warranty up front", desc: "Roofing has a reputation problem. Stating credentials plainly is the fastest trust builder." },
      { title: "Service pages by job type", desc: "Repair, replacement, storm damage, commercial and gutters each get their own page, so each can rank for its own searches." },
      { title: "Service area pages", desc: "One page per city or region you work in, written for that area, to win local searches." },
      { title: "Project gallery and reviews", desc: "Real before and after photos and Google reviews, which matter more than any slogan." },
      { title: "Financing and insurance claim info", desc: "Answers the questions that stop homeowners from calling." },
    ],
    channelMix: [
      { service: "Local SEO", href: "/services/seo", why: "Map pack and service-area pages bring steady, low-cost calls all year." },
      { service: "Google Ads", href: "/services/paid-advertising", why: "Search ads capture urgent storm and leak searches the day they happen." },
      { service: "Web design", href: "/services/web-design", why: "A fast, trustworthy site converts the traffic from both channels." },
    ],
    faqs: [
      { q: "How much does a roofing company website cost?", a: "Our Starter website is $299 for up to 5 pages and Growth is $499 for up to 12 pages, enough for most roofers including service pages and city pages. See the pricing page for what is included." },
      { q: "How do roofers get more leads online?", a: "Combine a Google Business Profile with reviews, service and city pages that rank, and Google Ads for urgent searches. A site that makes requesting an estimate take under a minute turns those visitors into calls." },
      { q: "Do I need to maintain the website myself?", a: "No. The site is built to be handed over: it needs no database, and we show you how to edit the basics. Optional website care plans start at $97 a month if you want us to handle updates." },
      { q: "Can you run Google Ads for storm season?", a: "Yes. We can prepare campaigns and landing pages in advance so you can switch them on when a storm hits your area." },
    ],
    relatedPosts: ["web-design-for-roofing-companies", "seo-for-small-business-us", "google-ads-vs-seo-small-business"],
  },
  {
    slug: "hvac",
    name: "HVAC companies",
    customerNoun: "HVAC company",
    blurb: "Emergency calls in a heatwave, plus maintenance plans in the off-season.",
    metaTitle: "Digital Marketing and Websites for HVAC Companies",
    metaDescription:
      "HVAC company websites, local SEO and Google Ads. Win emergency repair calls and sell maintenance plans. Fixed price, handed over to you.",
    h1: "Digital marketing and websites for HVAC companies.",
    intro:
      "HVAC demand arrives in bursts: a heatwave, a cold snap, a failed furnace at night. We build a site and search presence that win those emergency calls and then fill the quieter months with maintenance plans and installs.",
    searches: [
      "AC repair near me",
      "furnace repair [city]",
      "HVAC installation cost",
      "emergency heating repair",
      "air conditioner not cooling",
    ],
    buyingMoment:
      "Emergency repairs go to whoever shows up first and looks reliable. Installs and replacements are researched for longer, so cost guides and financing information help.",
    siteMustHaves: [
      { title: "Tap-to-call and 24/7 clarity", desc: "A prominent number, honest hours, and a note on response times." },
      { title: "Separate pages for repair, install and maintenance", desc: "Each service has different intent and different search terms." },
      { title: "Maintenance plan page", desc: "Recurring plans are where steady revenue comes from, and deserve their own page." },
      { title: "Brands, licenses and certifications", desc: "Trust signals for a purchase that costs real money." },
      { title: "Service area pages", desc: "City pages that rank for local searches." },
      { title: "Financing and rebate information", desc: "Helps larger installs move from research to enquiry." },
    ],
    channelMix: [
      { service: "Google Ads", href: "/services/paid-advertising", why: "Emergency repair searches spike with the weather and ads capture them instantly." },
      { service: "Local SEO", href: "/services/seo", why: "Steady map and service-area traffic through every season." },
      { service: "Email and automation", href: "/services/crm-automation", why: "Maintenance reminders and seasonal offers bring past customers back." },
    ],
    faqs: [
      { q: "How can an HVAC company get more calls?", a: "Show up in the map results with a strong Google Business Profile, rank pages for repair, install and maintenance, and run Google Ads during peak weather. A fast site with tap-to-call converts those visits." },
      { q: "What should an HVAC website include?", a: "Separate service pages, service-area pages, a maintenance plan page, credentials, reviews, and financing information, all with a clear call to action." },
      { q: "Can you automate maintenance reminders?", a: "Yes. Our email and automation service can send seasonal reminders and offers to past customers, using the CRM or tool you already have." },
      { q: "Is the website hard to maintain?", a: "No. It is a simple site with no database, handed over to you, with optional care plans from $97 a month." },
    ],
    relatedPosts: ["web-design-for-hvac-companies", "seo-for-small-business-us", "crm-automation-small-business-guide"],
  },
  {
    slug: "plumbing",
    name: "Plumbing companies",
    customerNoun: "plumber",
    blurb: "Burst-pipe searches at 11pm and the trust it takes to get the call.",
    metaTitle: "Digital Marketing and Websites for Plumbing Companies",
    metaDescription:
      "Plumber website design, local SEO and Google Ads that win emergency calls and booked jobs. Fixed-price website, handed over, with no database to manage.",
    h1: "Digital marketing and websites for plumbing companies.",
    intro:
      "A burst pipe does not wait for business hours. We build plumbing websites and local search presence that turn late-night emergencies and routine jobs into calls for your company.",
    searches: [
      "emergency plumber near me",
      "plumber in [city]",
      "blocked drain repair",
      "water heater replacement cost",
      "leak repair",
    ],
    buyingMoment:
      "Emergency searches convert fast and trust decides the winner. Planned work like water heaters and re-pipes is compared on price, reviews and clarity.",
    siteMustHaves: [
      { title: "One-tap emergency call", desc: "A sticky call button and clear availability on every page." },
      { title: "Pricing signals", desc: "Flat-rate or diagnostic fee ranges reduce cost anxiety before the call." },
      { title: "Pages by service", desc: "Drains, leaks, water heaters, repiping and commercial each get their own page." },
      { title: "Service area pages", desc: "City and neighborhood pages for local rankings." },
      { title: "License and insurance", desc: "Visible credentials to stand apart from lead-gen listings." },
      { title: "Real reviews and photos", desc: "Real people and real trucks build trust fast." },
    ],
    channelMix: [
      { service: "Google Ads", href: "/services/paid-advertising", why: "Emergency intent is highest on search. Ads put you at the top for it." },
      { service: "Local SEO", href: "/services/seo", why: "Map pack visibility keeps calls coming without paying per click." },
      { service: "Web design", href: "/services/web-design", why: "A clear site turns clicks into calls, and lowers your cost per lead." },
    ],
    faqs: [
      { q: "How do plumbers get more customers online?", a: "Rank in the map results, build a page per service and area, and use Google Ads for emergency searches. The website needs a click-to-call button and clear trust signals." },
      { q: "How much does a plumber website cost?", a: "Websites start at $299 for up to 5 pages and $499 for up to 12 pages. See the pricing page for what is included." },
      { q: "Do you build sites I can run without a developer?", a: "Yes. The site is a simple, no-database build that is handed over to you, with care plans from $97 a month if you want help." },
      { q: "Do plumbing websites need a blog?", a: "Not necessarily. Service and area pages matter most. A few helpful guides can help, but they are not required to start." },
    ],
    relatedPosts: ["web-design-for-plumbing-companies", "seo-for-small-business-us", "google-ads-ppc-beginners-guide"],
  },
  {
    slug: "electricians",
    name: "Electricians",
    customerNoun: "electrician",
    blurb: "Safety-driven searches where licensing and trust decide the job.",
    metaTitle: "Digital Marketing and Websites for Electricians",
    metaDescription:
      "Electrician website design, local SEO and Google Ads to win emergency and installation jobs. Fixed-price build handed over to you with no database to manage.",
    h1: "Digital marketing and websites for electricians.",
    intro:
      "People let electricians into their homes and trust them with safety. We build websites and local search presence that show you are licensed, reliable and easy to book.",
    searches: [
      "electrician near me",
      "emergency electrician [city]",
      "EV charger installation",
      "panel upgrade cost",
      "rewiring a house",
    ],
    buyingMoment:
      "Emergency faults need a fast answer, while panel upgrades, EV chargers and rewires are researched carefully. Both need proof that you are qualified.",
    siteMustHaves: [
      { title: "Licensing and safety credentials", desc: "Registration numbers and certifications, stated clearly." },
      { title: "Service pages by job", desc: "Emergency, rewiring, panel upgrades, lighting, EV chargers and commercial work." },
      { title: "Quote request in under a minute", desc: "Short form plus phone and WhatsApp." },
      { title: "Service area pages", desc: "Local pages for each town you cover." },
      { title: "Reviews and project photos", desc: "Evidence of tidy, safe work." },
      { title: "FAQ for common worries", desc: "Cost, timelines, disruption and certificates." },
    ],
    channelMix: [
      { service: "Local SEO", href: "/services/seo", why: "Electrician searches are local, and map results drive most calls." },
      { service: "Google Ads", href: "/services/paid-advertising", why: "Capture emergency and EV charger demand." },
      { service: "Web design", href: "/services/web-design", why: "A credible site turns browsers into booked quotes." },
    ],
    faqs: [
      { q: "How can an electrician get more jobs online?", a: "Appear in local map results, build pages for each service and area, and run ads for high-value jobs like EV chargers and panel upgrades." },
      { q: "How much does an electrician website cost?", a: "Our Starter is $299 and Growth is $499, enough for service and area pages. Details are on the pricing page." },
      { q: "Is the site easy to hand over?", a: "Yes. It is a no-database site you own, with optional care plans if you want help." },
      { q: "Can you help with EV charger installation leads?", a: "Yes. A dedicated page and a targeted campaign work well for this fast-growing service." },
    ],
    relatedPosts: ["seo-for-small-business-us", "google-ads-vs-seo-small-business", "contact-form-conversion-tips"],
  },
  {
    slug: "landscaping",
    name: "Landscaping and lawn care",
    customerNoun: "landscaper",
    blurb: "Seasonal demand, recurring contracts and before-and-after proof.",
    metaTitle: "Digital Marketing for Landscaping and Lawn Care Companies",
    metaDescription:
      "Digital marketing for landscaping and lawn care companies: local SEO, social media and a fast website that fills your spring calendar. Fixed price, handed over.",
    h1: "Digital marketing for landscaping and lawn care companies.",
    intro:
      "Landscaping is visual and seasonal. We build a site that shows your best work, and the local search and ads that fill your calendar before the season starts.",
    searches: [
      "lawn care near me",
      "landscaping company in [city]",
      "garden design",
      "lawn mowing service",
      "patio and hardscape installation",
    ],
    buyingMoment:
      "Searches rise as the season starts, and many buyers want recurring service. Photos of finished work often decide who gets the quote.",
    siteMustHaves: [
      { title: "Photo-led project gallery", desc: "Before and after images, loaded fast, organized by job type." },
      { title: "Service and seasonal pages", desc: "Lawn care, design, hardscaping, cleanups and snow removal where relevant." },
      { title: "Quote form with photo upload option", desc: "Reduces back and forth." },
      { title: "Recurring plan pages", desc: "Make the weekly or monthly service easy to say yes to." },
      { title: "Service area pages", desc: "Local rankings by town or district." },
      { title: "Reviews and social links", desc: "Proof that you do the work well." },
    ],
    channelMix: [
      { service: "Local SEO", href: "/services/seo", why: "Gets you found as demand builds each spring." },
      { service: "Social media", href: "/services/social-media-marketing", why: "Project photos and video suit Instagram and Facebook well." },
      { service: "Email and automation", href: "/services/crm-automation", why: "Seasonal reminders bring back past clients." },
    ],
    faqs: [
      { q: "How do landscapers get more customers?", a: "Show finished work on a fast website, rank for local searches, and use social media to display projects. Collecting reviews after every job compounds over time." },
      { q: "How much does a landscaping website cost?", a: "Starter is $299 and Growth is $499. A photo-heavy site fits comfortably in either." },
      { q: "Can customers request quotes with photos?", a: "Yes. A simple form can let visitors upload photos, which cuts the number of site visits you need." },
      { q: "Do I need to manage a database?", a: "No. The site is a simple build you own and can leave alone, with optional care plans." },
      { q: "Do you offer digital marketing for lawn care and turf care companies?", a: "Yes. We build the website, rank it for lawn care and landscaping searches in your service area, and run social media that shows your finished work." },
      { q: "Is social media worth it for landscapers?", a: "Usually yes. Before and after photos and short project videos do well on Instagram and Facebook, and they give quote requests a visual reason to pick you." },
    ],
    relatedPosts: ["digital-marketing-for-landscaping-and-lawn-care", "seo-for-small-business-us", "digital-marketing-cost-guide"],
  },
  {
    slug: "cleaning-services",
    name: "Cleaning services",
    customerNoun: "cleaning company",
    blurb: "Residential and commercial cleaners who win on trust and easy booking.",
    metaTitle: "Digital Marketing for Cleaning Companies and Services",
    metaDescription:
      "Digital marketing for cleaning companies: local SEO, PPC and a quote-ready website for house, office and carpet cleaners. Fixed price, handed over to you.",
    h1: "Digital marketing for cleaning companies and cleaning services.",
    intro:
      "Cleaning is a trust business with lots of competition. We build websites that make pricing and booking simple, and local marketing that brings in recurring customers.",
    searches: [
      "house cleaning near me",
      "office cleaning services [city]",
      "deep cleaning cost",
      "end of tenancy cleaning",
      "carpet cleaning",
    ],
    buyingMoment:
      "Buyers compare price, reviews and trust, then book the company that makes the next step easiest. Recurring plans are where the value is.",
    siteMustHaves: [
      { title: "Instant quote or clear pricing guide", desc: "Reduces hesitation and filters enquiries." },
      { title: "Online booking or quote form", desc: "Short, mobile-friendly, with calendar or call-back options." },
      { title: "Pages by service type", desc: "Regular, deep, move-out, office and carpet cleaning." },
      { title: "Trust section", desc: "Insurance, vetting of staff and satisfaction guarantee." },
      { title: "Service area pages", desc: "Local pages for each area you cover." },
      { title: "Reviews", desc: "The strongest proof a cleaner can show." },
    ],
    channelMix: [
      { service: "Local SEO", href: "/services/seo", why: "Most cleaning searches are local and map results dominate." },
      { service: "Google Ads", href: "/services/paid-advertising", why: "Quickly fills the schedule when starting out." },
      { service: "Email and automation", href: "/services/crm-automation", why: "Reminders and rebooking turn one-offs into regulars." },
    ],
    faqs: [
      { q: "How can a cleaning company get more clients?", a: "Rank locally, collect reviews, make quotes and booking quick, and run ads while SEO builds. Follow-up reminders turn first jobs into recurring ones." },
      { q: "How much does a cleaning company website cost?", a: "Websites start at $299 for up to 5 pages and $499 for up to 12 pages." },
      { q: "Can the site take bookings?", a: "Yes. We can add a booking or quote form that emails you, or connect a simple scheduling tool. It stays a simple, hand-over site." },
      { q: "Do you handle commercial cleaning marketing too?", a: "Yes. Commercial buyers search differently, so we build separate pages and, if useful, LinkedIn or outreach campaigns." },
      { q: "Do you run PPC for cleaning companies?", a: "Yes. We manage Google Ads for house cleaning, deep cleaning, office cleaning and carpet cleaning searches, for a fixed monthly fee with ad spend paid directly to Google." },
      { q: "Can you help a carpet cleaning or specialty cleaning business?", a: "Yes. Specialty services get their own pages and ads, because buyers search for them by name and compare far fewer companies." },
    ],
    relatedPosts: ["digital-marketing-for-cleaning-companies", "crm-automation-small-business-guide", "digital-marketing-cost-guide"],
  },
  {
    slug: "car-wash-and-detailing",
    name: "Car wash and auto detailing",
    customerNoun: "car wash",
    blurb: "Local discovery, memberships and photo-led trust for detailers.",
    metaTitle: "Websites and Marketing for Car Wash and Detailing",
    metaDescription:
      "Car wash and auto detailing website design, local SEO and social media marketing. Win local searches and memberships. Fixed-price website handed over to you.",
    h1: "Digital marketing and websites for car wash and auto detailing businesses.",
    intro:
      "Car wash and detailing customers search nearby and choose on reviews and photos. We build the site and local presence that make you the obvious choice, and push memberships and packages.",
    searches: [
      "car wash near me",
      "auto detailing in [city]",
      "ceramic coating cost",
      "mobile car detailing",
      "interior car cleaning",
    ],
    buyingMoment:
      "Most searches are local and immediate. Detailing and coatings are higher-value, so before and after photos and clear package pricing help buyers decide.",
    siteMustHaves: [
      { title: "Clear packages and pricing", desc: "Wash, detail and coating tiers with what is included." },
      { title: "Before and after gallery", desc: "The most persuasive content a detailer has." },
      { title: "Membership or subscription page", desc: "Promotes recurring revenue for car washes." },
      { title: "Booking or call-back form", desc: "Fast, mobile-friendly, with WhatsApp." },
      { title: "Location, hours and map", desc: "Optimized for near me searches." },
      { title: "Reviews", desc: "Visible star ratings and recent comments." },
    ],
    channelMix: [
      { service: "Local SEO", href: "/services/seo", why: "Near me searches and map visibility drive footfall." },
      { service: "Social media", href: "/services/social-media-marketing", why: "Transformation videos perform well on Instagram, TikTok and Facebook." },
      { service: "Web design", href: "/services/web-design", why: "A clean, fast site that shows packages and takes bookings." },
    ],
    faqs: [
      { q: "How can a car wash get more customers?", a: "Optimize your Google Business Profile, gather reviews, use short transformation videos, and promote memberships on a simple, fast website." },
      { q: "How much does a detailing website cost?", a: "Starter is $299 and Growth is $499. A package and gallery site fits within them." },
      { q: "Can the site take bookings?", a: "Yes. We can add a booking form or link a scheduling tool without adding a database to maintain." },
      { q: "Do you help with mobile detailing businesses?", a: "Yes. We build service-area pages so you rank in each area you travel to." },
    ],
    relatedPosts: ["seo-for-small-business-us", "contact-form-conversion-tips", "email-vs-sms-marketing-small-business"],
  },
  {
    slug: "remodeling-contractors",
    name: "Contractors and remodelers",
    customerNoun: "contractor",
    blurb: "Higher-ticket projects where portfolio and credibility win the bid.",
    metaTitle: "Digital Marketing for Remodeling Contractors and Remodelers",
    metaDescription:
      "Digital marketing for remodeling contractors and home renovation companies: local SEO, PPC and a portfolio website that wins kitchen and bathroom jobs. Fixed price.",
    h1: "Digital marketing for remodeling contractors and remodelers.",
    intro:
      "Remodeling jobs are big decisions. We build websites that showcase finished projects and answer the questions homeowners have, and the local search presence that brings in quote requests. Whether you run a home renovation company, a bathroom remodeling business or a general contracting firm, we handle SEO, PPC and the website as one system.",
    searches: [
      "kitchen remodel contractor",
      "bathroom renovation in [city]",
      "home extension builders",
      "general contractor near me",
      "basement finishing cost",
    ],
    buyingMoment:
      "Buyers research for weeks and compare several contractors. A strong portfolio, clear process and honest cost guidance move you onto the shortlist.",
    siteMustHaves: [
      { title: "Project portfolio with detail", desc: "Photos, scope, timeline and the story of each job." },
      { title: "Service pages by project type", desc: "Kitchens, bathrooms, additions, basements and more." },
      { title: "Process and timeline explained", desc: "Reduces anxiety about disruption and cost." },
      { title: "Cost guidance", desc: "Typical ranges help qualify leads and build trust." },
      { title: "License, insurance and warranty", desc: "Clear credentials." },
      { title: "Consultation request form", desc: "Short, with project type and budget range." },
    ],
    channelMix: [
      { service: "Local SEO", href: "/services/seo", why: "Project-type and area pages bring in qualified research traffic." },
      { service: "Content marketing", href: "/services/content-marketing", why: "Cost and process guides capture buyers early." },
      { service: "Web design", href: "/services/web-design", why: "Your portfolio is your sales pitch. It needs to look the part." },
    ],
    faqs: [
      { q: "How do contractors get more high-value leads?", a: "Rank pages for each project type and area, show detailed portfolio work, and publish cost and process guides. Ads can supplement while SEO builds." },
      { q: "How much does a contractor website cost?", a: "Websites start at $299 and $499, with larger portfolios quoted on request." },
      { q: "Will I need a developer to add new projects?", a: "We can set the site up so adding a project is simple, and offer care plans if you prefer to hand updates to us." },
      { q: "Do you build sites for general contractors and trades?", a: "Yes. The structure works for general contractors, remodelers, builders and specialist trades." },
      { q: "Do you offer PPC and Google Ads for remodelers?", a: "Yes. We run Google Ads for kitchen, bathroom and whole-home remodeling searches, with landing pages for each project type so clicks turn into consultation requests." },
      { q: "What does a digital marketing agency for remodeling contractors actually do?", a: "We build your portfolio website, rank it for project and area searches, manage paid search, and set up reviews and follow-up so more consultation requests become signed jobs." },
    ],
    relatedPosts: ["digital-marketing-for-remodeling-contractors", "web-design-for-roofing-companies", "digital-marketing-cost-guide"],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
