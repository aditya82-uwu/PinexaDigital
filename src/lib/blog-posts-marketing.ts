import type { Post } from "./blog-data";

/**
 * Digital marketing pillar and keyword-targeted guides. Kept in their own file so the
 * main blog-data.ts stays manageable. Featured images reuse existing /public/images/blog
 * files until dedicated artwork is produced.
 */
export const marketingPosts: Post[] = [
  {
    slug: "what-is-digital-marketing",
    title: "What is digital marketing? A complete beginner's guide for 2026.",
    excerpt:
      "Digital marketing explained: the main channels (SEO, PPC, social media, content, email), how they work together, and how a business should start.",
    seoTitle: "What Is Digital Marketing? Complete Guide (2026)",
    seoDescription:
      "What is digital marketing? Learn the main channels, including SEO, PPC, social media, content and email marketing, how they work together and how to get started.",
    date: "2026-10-13",
    readTime: "8 min read",
    category: "Digital Marketing",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/google-ads-vs-seo-small-business.webp",
    content: [
      {
        t: "p",
        v: "Digital marketing is the practice of promoting a business, product, or service through online channels: search engines, social platforms, email, websites, and paid advertising. Its goal is simple. Put your offer in front of people who are likely to want it, then guide them toward an action such as a call, a purchase, or a booking. Unlike billboards or print ads, almost every step can be measured, which is why digital marketing has become the default growth engine for businesses of every size and in every country.",
      },
      {
        t: "h2",
        v: "The main types of digital marketing",
      },
      {
        t: "ul",
        v: [
          "Search engine optimization (SEO): earning free, long-term visibility in Google and Bing. See our [SEO services](/services/seo).",
          "Pay-per-click advertising (PPC): paying for clicks from Google Ads, Meta Ads, LinkedIn Ads and similar platforms. See our [PPC and paid advertising service](/services/paid-advertising).",
          "Social media marketing: building an audience and demand on Instagram, Facebook, LinkedIn, TikTok, and YouTube. See [social media marketing](/services/social-media-marketing).",
          "Content marketing: articles, guides, videos, and tools that attract and educate buyers. See [content marketing](/services/content-marketing).",
          "Email marketing and automation: nurturing leads and customers with timely messages. See [email and marketing automation](/services/crm-automation).",
          "Website design and conversion optimization: the destination that turns traffic into inquiries. See [web design](/services/web-design).",
        ],
      },
      {
        t: "h2",
        v: "How the channels work together",
      },
      {
        t: "p",
        v: "The channels are not separate options on a menu. They form a system. Content gives SEO something to rank and gives social media something to share. Paid ads buy fast traffic while SEO builds slowly. Email turns one-time visitors into repeat customers. A good website sits at the center and converts all of it. When one piece is missing, the others work harder than they should. For example, great ads sending traffic to a slow, unclear page waste money on every click.",
      },
      {
        t: "h2",
        v: "Digital marketing vs traditional marketing",
      },
      {
        t: "p",
        v: "Traditional marketing, such as print, radio, and billboards, reaches broad audiences with limited tracking. Digital marketing lets you target by intent, location, interest, and behavior, test small budgets, and see which message produced which result. It is also far more flexible. You can pause a campaign that is not working today and put the money behind one that is.",
      },
      {
        t: "h2",
        v: "How to start digital marketing for your business",
      },
      {
        t: "ol",
        v: [
          "Define one measurable goal, such as 30 qualified inquiries a month, rather than a vague aim like more traffic.",
          "Understand your customer: what they search, where they spend time, and what makes them hesitate.",
          "Fix the foundation: a fast website, clear offer, working forms, and analytics tracking.",
          "Pick one or two channels to start with. For urgent demand choose paid search. For long-term growth choose SEO and content.",
          "Measure monthly, keep what works, and add channels as results justify them.",
        ],
      },
      {
        t: "note",
        v: "Starting with every channel at once almost always spreads budget too thin. Two channels done well beat six done badly.",
      },
      {
        t: "h2",
        v: "How long does digital marketing take to work?",
      },
      {
        t: "p",
        v: "Paid advertising can produce traffic the same day, though it needs a few weeks of testing to become efficient. SEO and content marketing typically need three to six months before the impact is clear, and they keep paying off afterward. [Our guide to how long SEO takes](/blog/how-long-does-seo-take) gives a realistic timeline.",
      },
      {
        t: "p",
        v: "If you would like a plan built around your market and budget, [ask us for a free marketing audit](/contact). We work with businesses worldwide and reply within 24 hours.",
      },
    ],
  },
  {
    slug: "digital-marketing-strategy-guide",
    title: "How to build a digital marketing strategy that actually works.",
    excerpt:
      "A step-by-step framework for building a digital marketing strategy: goals, audience, channel mix, budget, tracking, and a 90-day plan.",
    seoTitle: "Digital Marketing Strategy: Step-by-Step Guide",
    seoDescription:
      "Build a digital marketing strategy in seven steps: set goals, define your audience, choose channels, set a budget, track results and plan your first 90 days.",
    date: "2026-10-12",
    readTime: "9 min read",
    category: "Digital Marketing",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/does-my-business-need-a-blog.webp",
    content: [
      {
        t: "p",
        v: "A digital marketing strategy is a written plan that connects your business goals to specific channels, messages, budgets, and measurements. Without one, businesses tend to drift from tactic to tactic: a few social posts, a month of ads, a blog that goes quiet. A strategy does the opposite. It decides what you will do, what you will not do, and how you will know it worked.",
      },
      {
        t: "h2",
        v: "Step 1: Set goals tied to revenue",
      },
      {
        t: "p",
        v: "Start from the business outcome and work backward. If you need 10 new customers a month and close 25% of qualified leads, you need 40 qualified leads. If your website converts 3% of visitors into leads, you need roughly 1,300 visits. Now you have a number every channel can be judged against, instead of vague targets like brand awareness.",
      },
      {
        t: "h2",
        v: "Step 2: Define your audience and their search behavior",
      },
      {
        t: "p",
        v: "Write down who buys, what problem they have, which questions they type into Google, and what makes them trust a provider. Look at the countries and languages you sell in, because search terms, platforms, and buying habits vary by market. A buyer in the UK, the UAE, and Australia may use quite different words for the same service.",
      },
      {
        t: "h2",
        v: "Step 3: Audit what you already have",
      },
      {
        t: "p",
        v: "Review your website speed and structure, your current rankings, your ad accounts, your social profiles, and your email list. Look at competitors to see which keywords and platforms they win on. This usually reveals quick wins: pages with no title tags, ads sending traffic to the homepage, or a list that has never been emailed.",
      },
      {
        t: "h2",
        v: "Step 4: Choose your channel mix",
      },
      {
        t: "ul",
        v: [
          "Need leads this month: start with [Google Ads](/services/paid-advertising) and a dedicated landing page.",
          "Building durable, low-cost traffic: invest in [SEO](/services/seo) and [content marketing](/services/content-marketing).",
          "Visual or consumer product: add [social media marketing](/services/social-media-marketing) and creator content.",
          "Repeat purchases or long sales cycles: build [email and automation](/services/crm-automation).",
        ],
      },
      {
        t: "h2",
        v: "Step 5: Set a budget and rules for spending it",
      },
      {
        t: "p",
        v: "Many businesses set aside a percentage of revenue for marketing, and growth-focused companies often spend more than those maintaining their position. Whatever the number, split it deliberately, for example 60% to your proven channel, 30% to a promising second channel, and 10% to testing. Review the split quarterly. For cost expectations, see our [digital marketing pricing guide](/blog/digital-marketing-cost-guide).",
      },
      {
        t: "h2",
        v: "Step 6: Put tracking in place before you launch",
      },
      {
        t: "p",
        v: "Install Google Analytics 4, Google Search Console, and conversion tracking for forms, calls, and purchases. Without this you cannot compare channels. Use UTM tags on every campaign link so each lead has a known source.",
      },
      {
        t: "h2",
        v: "Step 7: Build a 90-day plan and review monthly",
      },
      {
        t: "ol",
        v: [
          "Days 1 to 30: fix the website basics, set up tracking, launch one paid campaign, and publish the first priority pages.",
          "Days 31 to 60: improve landing pages from the data, publish more content, start email follow-up, and test new ad creative.",
          "Days 61 to 90: cut weak campaigns, scale the best ones, and plan the next quarter.",
        ],
      },
      {
        t: "p",
        v: "If you would rather not build this alone, [talk to us about a free audit](/contact). We will turn your goals into a plan with a fixed quote.",
      },
    ],
  },
  {
    slug: "digital-marketing-cost-guide",
    title: "How much do digital marketing services cost in 2026?",
    excerpt:
      "What digital marketing really costs: typical pricing models for SEO, PPC, social media, content, and email, what drives price, and how to avoid overpaying.",
    seoTitle: "Digital Marketing Cost 2026: Price List and Packages",
    seoDescription:
      "How much does digital marketing cost? Monthly price list for SEO, PPC, social, content and email, plus agency rates, subscriptions and how to budget.",
    date: "2026-10-11",
    readTime: "8 min read",
    category: "Pricing",
    accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    image: "/images/blog/seo-pricing-guide-small-business.webp",
    content: [
      {
        t: "p",
        v: "Digital marketing costs vary widely because the work varies widely. A local business that needs a handful of calls a week has very different needs from an international e-commerce brand fighting for competitive keywords. Most agencies charge in one of four ways: a monthly retainer, a fixed project fee, an hourly rate, or a percentage of ad spend. Understanding each model helps you compare quotes honestly.",
      },
      {
        t: "h2",
        v: "How much does digital marketing cost? The short answer",
      },
      {
        t: "p",
        v: "Most small and mid-size businesses spend between $1,000 and $5,000 a month on digital marketing services, plus ad spend. A single channel such as SEO or PPC management usually costs $500 to $3,000 a month, and a multi-channel retainer costs more. One-time projects such as a website or CRM setup are priced separately. The sections below break this down by channel, model and business size.",
      },
      {
        t: "ul",
        v: [
          "Local business starting out: about $500 to $1,500 a month, usually one channel plus a good website.",
          "Growing small business: about $1,500 to $4,000 a month across two or three channels.",
          "Established or multi-market brand: $4,000 a month and up, with several channels and regular reporting.",
        ],
      },
      {
        t: "p",
        v: "Want a number for your own situation? Build a plan with the [plan builder on our pricing page](/pricing), or [request a free audit](/contact) and we will send a fixed quote.",
      },
      {
        t: "h2",
        v: "Common pricing models",
      },
      {
        t: "ul",
        v: [
          "Monthly retainer: a fixed fee for an agreed scope, common for SEO, content, social media, and ad management. This is the most predictable model.",
          "Fixed project fee: a one-time price for a defined deliverable, such as a website, a CRM setup, or an audit.",
          "Hourly: flexible, but easy to overrun and hard to budget. We avoid it for ongoing work.",
          "Percentage of ad spend: a fee that rises as your budget rises, which can reward spending rather than results. We use fixed management fees instead.",
        ],
      },
      {
        t: "h2",
        v: "What drives the price",
      },
      {
        t: "ul",
        v: [
          "Competition: ranking for competitive keywords or bidding in expensive ad auctions costs more than a quiet niche.",
          "Scope: the number of channels, countries, languages, and locations involved.",
          "Starting point: a site with technical problems or no tracking needs foundation work first.",
          "Content volume: more articles, pages, and creative assets means more production time.",
          "Experience: senior strategists cost more than generalists, and often save money by avoiding wasted effort.",
        ],
      },
      {
        t: "h2",
        v: "Ad spend is separate from agency fees",
      },
      {
        t: "p",
        v: "Money you spend on Google, Meta, or LinkedIn goes directly to those platforms. Your agency fee is what you pay for strategy, setup, and optimization. Always ask for both figures separately, and make sure the ad accounts are in your name. Our [PPC service](/services/paid-advertising) works this way.",
      },
      {
        t: "h2",
        v: "What to expect by channel",
      },
      {
        t: "p",
        v: "SEO is a compounding investment that takes months to mature; see our [SEO pricing guide](/blog/seo-pricing-guide-small-business) for the factors in detail. Paid search can deliver leads quickly, but each lead has a cost that depends on your market. Social media management pays for consistent content and community work. Content marketing pays for research, writing, and editing. Email and automation are typically a setup cost plus a lighter monthly fee.",
      },
      {
        t: "h2",
        v: "Digital marketing price list: typical monthly costs",
      },
      {
        t: "ul",
        v: [
          "SEO: roughly $500 to $3,000 a month for most small and mid-size businesses.",
          "PPC and Google Ads management: roughly $500 to $2,000 a month in fees, plus ad spend. See [PPC management pricing](/blog/ppc-management-pricing).",
          "Social media marketing: roughly $500 to $2,500 a month.",
          "Content marketing: roughly $500 to $3,000 a month. See [content marketing pricing](/blog/content-marketing-pricing-guide).",
          "Email marketing and automation: roughly $300 to $1,500 a month.",
          "Website design: from a few hundred dollars to $10,000 or more, depending on size and custom work.",
        ],
      },
      {
        t: "note",
        v: "These are typical market ranges, not our quotes. Prices depend on your country, industry, and competition.",
      },
      {
        t: "h2",
        v: "Cost breakdown of end-to-end digital marketing services",
      },
      {
        t: "p",
        v: "A full-service program usually combines a strategy and audit phase, a website or landing page foundation, one or two traffic channels such as SEO and paid ads, content, email or automation, and monthly reporting. Many businesses start with one traffic channel and a fixed-price website, then add services as results come in. For what bundled plans include, see our guide to [digital marketing packages and monthly pricing](/blog/digital-marketing-packages-and-monthly-pricing).",
      },
      {
        t: "h2",
        v: "How much does a digital marketing agency cost?",
      },
      {
        t: "p",
        v: "Most agencies charge between $1,000 and $5,000 a month for a multi-channel retainer, though small local campaigns can cost less and enterprise programs far more. Agency fees are separate from ad spend. Always ask for a written scope and what is included before you compare prices.",
      },
      {
        t: "h2",
        v: "Is digital marketing a subscription? Contracts and monthly plans",
      },
      {
        t: "p",
        v: "Most ongoing digital marketing is sold as a monthly subscription, because channels like SEO, social media and ad management are continuous work rather than a one-time job. Before you sign, ask whether the plan is month to month or has a minimum term, what notice you need to cancel, and who owns the accounts and content if you leave. A plan you can leave with your data and ad accounts intact is a far safer purchase than a long contract.",
      },
      {
        t: "h2",
        v: "Agency rates versus freelancers and in-house hires",
      },
      {
        t: "p",
        v: "Freelancers often charge less per hour than agencies, but you manage the work, and one person rarely covers SEO, ads, content, design and analytics well. An in-house marketer gives you focus, but the salary is a fixed cost before you pay for tools or ad spend. Agencies cost more per hour than freelancers and less than a full team, and they bring specialists in every channel. Many businesses combine them: one in-house lead and an agency for execution.",
      },
      {
        t: "h2",
        v: "Red flags in digital marketing quotes",
      },
      {
        t: "ul",
        v: [
          "Guaranteed page one rankings or guaranteed results in a few weeks.",
          "Long lock-in contracts with no exit clause.",
          "No access to your own ad accounts or analytics.",
          "Reports full of impressions and followers, with no leads or revenue.",
          "A price that is far below every other quote. Cheap work often means templated, outsourced work.",
        ],
      },
      {
        t: "note",
        v: "A good quote names the deliverables, the reporting, the contract length, and who owns the accounts. If any of those are missing, ask before signing.",
      },
      {
        t: "p",
        v: "Our pricing is transparent: websites start at $299, simple automations at $200, website care at $97 a month, and marketing retainers are quoted after a free audit. See the full breakdown on our [pricing page](/pricing), or [ask for a quote](/contact).",
      },
    ],
  },
  {
    slug: "social-media-marketing-guide",
    title: "Social media marketing for business: a practical guide for 2026.",
    excerpt:
      "How to do social media marketing that produces results: choosing platforms, planning content, growing an audience, and measuring what matters.",
    seoTitle: "Social Media Marketing Guide: Plan, Post, Measure",
    seoDescription:
      "A practical social media marketing guide: choose the right platforms, plan content, grow your audience, run paid social and measure leads, not just likes.",
    date: "2026-10-10",
    readTime: "8 min read",
    category: "Social Media",
    accent: "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400",
    image: "/images/blog/contact-form-conversion-tips.webp",
    content: [
      {
        t: "p",
        v: "Social media marketing is the use of platforms such as Instagram, Facebook, LinkedIn, TikTok, YouTube, and X to build awareness, trust, and demand for a business. Done well, it does three jobs: it introduces you to people who have never heard of you, it keeps you visible while they decide, and it gives customers a place to see proof that you are real. Done badly, it becomes a content treadmill that earns likes and no customers.",
      },
      {
        t: "h2",
        v: "Choose platforms by audience, not by trend",
      },
      {
        t: "ul",
        v: [
          "LinkedIn: best for B2B, professional services, and recruiting.",
          "Instagram: strong for visual brands, local services, beauty, food, travel, and lifestyle.",
          "Facebook: still valuable for local businesses, community groups, and older demographics.",
          "TikTok and YouTube Shorts: powerful for reach and product discovery through short video.",
          "YouTube: a search engine in its own right, ideal for tutorials and long-form trust building.",
        ],
      },
      {
        t: "p",
        v: "Pick two platforms where your buyers already spend time and commit to them for six months before judging results. Spreading across five channels usually means being mediocre on all of them.",
      },
      {
        t: "h2",
        v: "Build content pillars",
      },
      {
        t: "p",
        v: "Content pillars are three to five themes you post about repeatedly, such as educational tips, behind the scenes, customer results, product or service demonstrations, and industry opinions. Pillars make planning faster and make your brand recognizable. A useful mix is mostly helpful or entertaining content, with a smaller share of direct promotion.",
      },
      {
        t: "h2",
        v: "Format matters more than most people expect",
      },
      {
        t: "ul",
        v: [
          "Short vertical video usually earns the widest reach on Instagram, TikTok, and YouTube.",
          "Carousels work well for step-by-step education and are often saved and shared.",
          "Text-led posts and document carousels perform well on LinkedIn.",
          "Stories and live sessions build familiarity with people who already follow you.",
        ],
      },
      {
        t: "h2",
        v: "Combine organic and paid social",
      },
      {
        t: "p",
        v: "Organic posting builds trust slowly, and paid social puts your best content in front of new people on purpose. A practical approach is to promote the posts that already perform well, then retarget the people who watched or visited your site. Our [paid advertising team](/services/paid-advertising) builds these campaigns on Meta, LinkedIn, and TikTok.",
      },
      {
        t: "h2",
        v: "Measure what matters",
      },
      {
        t: "p",
        v: "Likes and followers are signals, not outcomes. Track reach, engagement rate, link clicks, inquiries from social, and sales influenced by social. Use UTM links so traffic from each post shows up in Google Analytics. Review monthly and double down on formats that bring people to your website.",
      },
      {
        t: "h2",
        v: "Common social media marketing mistakes",
      },
      {
        t: "ul",
        v: [
          "Posting irregularly, then disappearing for weeks.",
          "Using the same caption and format on every platform.",
          "Ignoring comments and messages, which are free chances to build trust.",
          "Buying followers, which damages engagement and credibility.",
          "Sending followers to a website that is slow or unclear.",
        ],
      },
      {
        t: "p",
        v: "If you want a consistent social presence without running it yourself, see our [social media marketing service](/services/social-media-marketing) or [request a free audit](/contact).",
      },
    ],
  },
  {
    slug: "google-ads-ppc-beginners-guide",
    title: "Google Ads and PPC for beginners: how it works and how much to spend.",
    excerpt:
      "How pay-per-click advertising works, how Google Ads pricing is set, how to choose a budget, and the mistakes that waste ad spend.",
    seoTitle: "Google Ads & PPC Beginner's Guide (2026)",
    seoDescription:
      "How Google Ads and PPC work: auction basics, cost per click, budgets, campaign types, conversion tracking and the most common mistakes that waste spend.",
    date: "2026-10-09",
    readTime: "9 min read",
    category: "PPC",
    accent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    image: "/images/blog/landing-page-vs-homepage-ppc.webp",
    content: [
      {
        t: "p",
        v: "Pay-per-click (PPC) advertising means you pay when someone clicks your ad rather than when it is shown. Google Ads is the largest PPC platform, placing your ads on Google Search, YouTube, Gmail, and partner sites. For businesses that need leads quickly, it is one of the few channels that can send ready-to-buy visitors to your website on the same day you launch.",
      },
      {
        t: "h2",
        v: "How Google Ads works",
      },
      {
        t: "p",
        v: "Each time someone searches, Google runs a fast auction between advertisers. Your position and cost depend on your bid and on your Quality Score, which reflects how relevant your ad and landing page are to the search. This means a better ad and page can win more clicks at a lower price than a competitor who simply bids more.",
      },
      {
        t: "h2",
        v: "Main Google Ads campaign types",
      },
      {
        t: "ul",
        v: [
          "Search: text ads shown when people search for specific keywords. Best for high-intent leads.",
          "Shopping: product listings with images and prices, essential for e-commerce.",
          "Performance Max: automated campaigns across Google channels, driven by your goals and assets.",
          "Display and YouTube: visual and video ads for awareness and remarketing.",
          "Local campaigns: ads that promote store visits and calls.",
        ],
      },
      {
        t: "h2",
        v: "How much should you spend on Google Ads?",
      },
      {
        t: "p",
        v: "Start from your numbers, not a round figure. If your average sale is worth $1,000, you close one in five leads, and you are willing to spend up to $200 to win a customer, then you can pay about $40 per lead. If keywords in your market cost $4 a click and 10% of visitors enquire, each lead costs about $40. Multiply the leads you want by that cost and you have a monthly budget with a logic behind it.",
      },
      {
        t: "note",
        v: "Budget enough to gather data. Too little spread across many keywords teaches you nothing and rarely produces a stable cost per lead.",
      },
      {
        t: "h2",
        v: "Set up conversion tracking first",
      },
      {
        t: "p",
        v: "Google's algorithms optimize toward the conversions you tell them about. Track form submissions, phone calls, bookings, and purchases through Google Tag Manager or Google Analytics 4. Without that, you are paying for clicks and guessing at results.",
      },
      {
        t: "h2",
        v: "Mistakes that waste ad spend",
      },
      {
        t: "ul",
        v: [
          "Sending all traffic to the homepage instead of a focused landing page. See [landing page vs homepage for PPC](/blog/landing-page-vs-homepage-ppc).",
          "Using broad match keywords with no negative keywords, which attracts irrelevant searches.",
          "Ignoring search terms reports, where wasted spend hides.",
          "Not separating brand and non-brand campaigns.",
          "Judging results after three days instead of allowing for a learning period.",
        ],
      },
      {
        t: "h2",
        v: "Google Ads or SEO?",
      },
      {
        t: "p",
        v: "They are complementary. Ads are fast and controllable but stop when the budget stops. SEO is slower but keeps paying after the work is done. Most businesses benefit from starting with ads while SEO matures. Our comparison of [Google Ads vs SEO](/blog/google-ads-vs-seo-small-business) helps you choose where the first dollar should go.",
      },
      {
        t: "p",
        v: "We manage Google Ads, Meta Ads, and LinkedIn Ads for businesses worldwide with fixed management fees. [Request a free ads audit](/contact) and we will show you where your budget is leaking.",
      },
    ],
  },
  {
    slug: "content-marketing-strategy-guide",
    title: "Content marketing strategy: how to plan content that ranks and converts.",
    excerpt:
      "How to build a content marketing strategy: research topics, map content to the buyer journey, write for search and AI answers, and measure results.",
    seoTitle: "Content Marketing Strategy Guide (2026)",
    seoDescription:
      "Build a content marketing strategy that ranks: topic research, buyer-journey mapping, content types, publishing cadence and how to measure leads from content.",
    date: "2026-10-08",
    readTime: "8 min read",
    category: "Content",
    accent: "bg-lime-500/10 text-lime-600 dark:text-lime-400",
    image: "/images/blog/does-my-business-need-a-blog.webp",
    content: [
      {
        t: "p",
        v: "Content marketing is the creation and distribution of useful information, such as articles, guides, videos, and tools, that attracts the right audience and moves them toward becoming customers. A strong content strategy turns your website into an asset that earns traffic month after month without paying for every visit.",
      },
      {
        t: "h2",
        v: "Start with topic research, not ideas",
      },
      {
        t: "p",
        v: "Use keyword research tools, Google Search Console, People Also Ask boxes, and your sales team's most common questions to build a list of topics people really search. For each topic, check what currently ranks and what is missing. The best opportunities are questions with clear commercial value where existing answers are thin, outdated, or generic.",
      },
      {
        t: "h2",
        v: "Map content to the buyer journey",
      },
      {
        t: "ul",
        v: [
          "Awareness: educational guides and explainers, such as \"what is\" and \"how to\" content.",
          "Consideration: comparisons, checklists, and buying guides that help people evaluate options.",
          "Decision: service pages, case studies, pricing explanations, and FAQs that remove the last doubts.",
        ],
      },
      {
        t: "p",
        v: "Most blogs overinvest in awareness and neglect decision content. The pages closest to the sale often convert best, so plan them early.",
      },
      {
        t: "h2",
        v: "Organize with topic clusters",
      },
      {
        t: "p",
        v: "Rather than publishing unrelated posts, build clusters: one comprehensive pillar page on a core topic, supported by detailed articles on its subtopics, all linked together. This shows search engines your depth on a subject and helps readers move naturally through your site. Our [SEO guide for small businesses](/blog/seo-for-small-business-us) is a good example of a pillar page.",
      },
      {
        t: "h2",
        v: "Write for people, structure for search and AI",
      },
      {
        t: "ul",
        v: [
          "Answer the main question in the first paragraph, then add depth.",
          "Use clear headings that match how people phrase questions.",
          "Include real examples, numbers, and first-hand experience, which competitors cannot copy.",
          "Add FAQ sections and schema markup where they genuinely help the reader.",
          "Cite credible sources and keep facts current.",
        ],
      },
      {
        t: "p",
        v: "This also helps your content get cited in AI answers. We cover this in detail in our [guide to AEO and GEO](/blog/ai-search-optimization-aeo-geo-guide).",
      },
      {
        t: "h2",
        v: "Set a cadence you can keep",
      },
      {
        t: "p",
        v: "Two high-quality articles a month, kept up for a year, beat ten rushed posts followed by silence. Include time in your plan to refresh older posts, since updating a page that already ranks is often faster than building a new one.",
      },
      {
        t: "h2",
        v: "Measure what content earns",
      },
      {
        t: "p",
        v: "Track organic traffic, rankings, time on page, inquiries that started on a blog post, and assisted conversions in GA4. Report by topic cluster so you can see which subjects produce leads and which only produce visits.",
      },
      {
        t: "p",
        v: "Whether you need a content plan, writers, or the whole engine, our [content marketing team](/services/content-marketing) can help. [Ask for a free content plan](/contact).",
      },
    ],
  },
  {
    slug: "email-marketing-best-practices",
    title: "Email marketing best practices: build a list, write better, and automate.",
    excerpt:
      "Email marketing best practices for 2026: list building, segmentation, subject lines, deliverability, automation flows, and the rules to follow worldwide.",
    seoTitle: "Email Marketing Best Practices (2026)",
    seoDescription:
      "Email marketing best practices: grow a quality list, segment, write subject lines that get opened, improve deliverability and set up automated flows legally.",
    date: "2026-10-07",
    readTime: "8 min read",
    category: "Email",
    accent: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    image: "/images/blog/email-vs-sms-marketing-small-business.webp",
    content: [
      {
        t: "p",
        v: "Email marketing remains one of the most reliable channels for turning interest into revenue, because you own the list. You are not at the mercy of an algorithm change on a social platform. The businesses that do it well treat email as a relationship, not a broadcast: useful, timely, and sent to people who asked for it.",
      },
      {
        t: "h2",
        v: "Build a list the right way",
      },
      {
        t: "ul",
        v: [
          "Offer something genuinely useful in exchange for an address: a checklist, a template, a discount, or a free audit.",
          "Place sign-up forms on high-traffic pages, blog posts, and at checkout.",
          "Use clear consent language. Pre-ticked boxes and bought lists damage deliverability and break the law in many countries.",
          "Confirm new sign-ups with a welcome email.",
        ],
      },
      {
        t: "h2",
        v: "Segment before you send",
      },
      {
        t: "p",
        v: "A single message to everyone is rarely the best message for anyone. Even simple segments, such as new subscribers, customers, past customers, and people interested in a specific product, lift engagement. Behavior-based segments, like visited a pricing page, work even better.",
      },
      {
        t: "h2",
        v: "Subject lines and content that get read",
      },
      {
        t: "ul",
        v: [
          "Keep subject lines clear and specific. Curiosity helps, but deception destroys trust.",
          "Write the preview text deliberately instead of letting it default to \"view in browser\".",
          "Lead with one idea and one call to action per email.",
          "Write like a person. Short paragraphs and plain language beat marketing jargon.",
          "Design for mobile first, as most emails are opened on phones.",
        ],
      },
      {
        t: "h2",
        v: "Automations worth building first",
      },
      {
        t: "ol",
        v: [
          "Welcome series for new subscribers.",
          "Abandoned cart and browse abandonment for online stores.",
          "Lead nurture sequence that follows up inquiries and educates over weeks.",
          "Post-purchase flow: thank you, how to use, review request, and cross-sell.",
          "Win-back campaign for customers who have gone quiet.",
        ],
      },
      {
        t: "p",
        v: "These are the flows we most often set up in our [email and marketing automation service](/services/crm-automation). They run in the background and often bring in more revenue than regular newsletters. If you are weighing channels, see our comparison of [email vs SMS marketing](/blog/email-vs-sms-marketing-small-business).",
      },
      {
        t: "h2",
        v: "Deliverability basics",
      },
      {
        t: "ul",
        v: [
          "Authenticate your domain with SPF, DKIM, and DMARC.",
          "Send from a recognizable name and a consistent address.",
          "Remove inactive subscribers regularly.",
          "Make unsubscribing easy. It protects your sender reputation.",
        ],
      },
      {
        t: "h2",
        v: "Follow the rules that apply to your audience",
      },
      {
        t: "p",
        v: "CAN-SPAM in the United States, GDPR and PECR in Europe and the UK, CASL in Canada, and the Spam Act in Australia all require honest sender details, a working unsubscribe, and, in many cases, prior consent. If you email across borders, follow the strictest rule that applies. This is not legal advice, so check your specific obligations.",
      },
      {
        t: "p",
        v: "Need an email program built or repaired? [Tell us what platform you use](/contact) and we will map out the flows that will pay back fastest.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-digital-marketing-agency",
    title: "How to choose a digital marketing agency: 10 questions to ask first.",
    excerpt:
      "How to pick a digital marketing agency: the questions to ask, red flags to avoid, what a good proposal includes, and how to compare quotes fairly.",
    seoTitle: "How to Choose a Digital Marketing Agency",
    seoDescription:
      "How to choose a digital marketing agency: 10 questions to ask, red flags to watch for, what a good proposal includes and how to compare agency quotes.",
    date: "2026-10-06",
    readTime: "7 min read",
    category: "Digital Marketing",
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    image: "/images/blog/how-to-choose-a-web-design-agency.webp",
    content: [
      {
        t: "p",
        v: "Choosing a digital marketing agency is a trust decision. You are handing over budget, brand voice, and access to your accounts, and results take months to judge. The right agency becomes an extension of your team. The wrong one burns a quarter of your budget before you realize it. These ten questions help you tell the difference.",
      },
      {
        t: "h2",
        v: "Ten questions to ask",
      },
      {
        t: "ol",
        v: [
          "What results have you delivered for businesses like mine, and can I speak to a client?",
          "Who will actually work on my account, and how often will we talk?",
          "How will you measure success? Ask for leads, cost per lead, and revenue, not impressions.",
          "Will I own my ad accounts, analytics, website, and content?",
          "What does your pricing include, and is any of it percentage-based?",
          "How long is the contract, and how do I exit if it is not working?",
          "What is your process for the first 90 days?",
          "How do you handle my market, language, and competitors?",
          "What would you not recommend for my business?",
          "What will your reports look like? Ask to see a sample.",
        ],
      },
      {
        t: "h2",
        v: "Red flags",
      },
      {
        t: "ul",
        v: [
          "Guarantees of rankings, such as number one on Google, or overnight results.",
          "Vague explanations of tactics, or reliance on buzzwords.",
          "Long contracts with high cancellation fees.",
          "No willingness to share access or documentation.",
          "A one-size-fits-all package offered before they have looked at your business.",
          "Case studies with no numbers, or numbers with no context.",
        ],
      },
      {
        t: "h2",
        v: "What a good proposal includes",
      },
      {
        t: "ul",
        v: [
          "A summary of your current situation based on an actual audit.",
          "Clear goals and how they will be measured.",
          "A list of specific deliverables and a timeline.",
          "Itemized pricing, with ad spend shown separately.",
          "The reporting schedule and who your point of contact is.",
        ],
      },
      {
        t: "h2",
        v: "Specialist or full-service?",
      },
      {
        t: "p",
        v: "Specialist agencies go deep on one channel, which suits businesses with a clear need such as SEO only. Full-service agencies coordinate several channels under one plan, which suits businesses that need search, ads, content, and email to work together without duplicated cost. The question to ask either way is who owns the overall result.",
      },
      {
        t: "p",
        v: "If you are also hiring for web design, our guide on [how to choose a web design agency](/blog/how-to-choose-a-web-design-agency) covers the equivalent questions. And if you would like to see how we answer all ten, [book a free audit](/contact).",
      },
    ],
  },
  {
    slug: "lead-generation-strategies-for-small-business",
    title: "Lead generation strategies for small businesses that work in 2026.",
    excerpt:
      "Proven lead generation strategies for small businesses: SEO, Google Ads, local search, content, email, referrals, and the follow-up that turns leads into customers.",
    seoTitle: "Lead Generation Strategies for Small Business",
    seoDescription:
      "Lead generation strategies for small businesses in 2026: SEO, PPC, local search, content, social, email and the fast follow-up that turns inquiries into customers.",
    date: "2026-10-05",
    readTime: "8 min read",
    category: "Lead Generation",
    accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    image: "/images/blog/crm-automation-small-business-guide.webp",
    content: [
      {
        t: "p",
        v: "Lead generation is the process of attracting people who show real interest in what you sell and capturing their details so you can follow up. For a small business, the best lead generation strategy is rarely a single tactic. It combines one channel that brings in demand quickly, one that builds lasting visibility, and a follow-up system that stops leads leaking away.",
      },
      {
        t: "h2",
        v: "Capture demand that already exists",
      },
      {
        t: "ul",
        v: [
          "Google Ads on high-intent keywords such as \"service plus city\" brings in people who are ready to buy now. See [PPC management](/services/paid-advertising).",
          "Local SEO and an optimized Google Business Profile put you in the map results for near-me searches. Read our [local SEO guide](/blog/seo-for-small-business-us).",
          "Service pages that target specific searches rank and convert better than a single general page. See [SEO services](/services/seo).",
        ],
      },
      {
        t: "h2",
        v: "Create demand for people who are not searching yet",
      },
      {
        t: "ul",
        v: [
          "Content that answers the questions buyers have early in the process.",
          "Social media and short video that put your expertise in front of new audiences.",
          "Meta Ads and LinkedIn Ads targeting well-defined audiences with a clear offer.",
          "Partnerships and referrals, one of the lowest-cost sources of high-trust leads.",
        ],
      },
      {
        t: "h2",
        v: "Make conversion easy",
      },
      {
        t: "p",
        v: "More traffic is only useful if visitors take action. Use one clear call to action per page, a short form, visible phone and WhatsApp options, and proof such as reviews and case studies. Our [contact form tips](/blog/contact-form-conversion-tips) show what typically lifts submissions.",
      },
      {
        t: "h2",
        v: "Offer a lead magnet",
      },
      {
        t: "p",
        v: "A lead magnet is a free resource exchanged for contact details. Good examples are a checklist, a template, a quote calculator, a free audit, or a short email course. The best ones solve a small, specific problem and naturally lead to your paid service.",
      },
      {
        t: "h2",
        v: "Follow up fast",
      },
      {
        t: "p",
        v: "Speed to lead decides who wins the job. Replying within minutes dramatically improves the chance of a conversation compared with replying hours later. Automate the first response with an email, SMS, or WhatsApp message and route the lead to a person immediately. We cover how in our [CRM automation guide](/blog/crm-automation-small-business-guide).",
      },
      {
        t: "h2",
        v: "Track cost per lead by channel",
      },
      {
        t: "p",
        v: "Record where every lead comes from, what it cost, and whether it became a customer. After a few months you will know which channel deserves more budget. Without that data, lead generation turns into guesswork.",
      },
      {
        t: "p",
        v: "If you want a lead generation plan for your market, [ask for a free audit](/contact). We will show you the quickest wins first.",
      },
    ],
  },
  {
    slug: "conversion-rate-optimization-guide",
    title: "Conversion rate optimization (CRO): a practical guide to turning visitors into leads.",
    excerpt:
      "What conversion rate optimization is, how to calculate your conversion rate, and the tests and fixes that most reliably lift leads and sales.",
    seoTitle: "Conversion Rate Optimization (CRO) Guide",
    seoDescription:
      "Conversion rate optimization explained: how to calculate conversion rate, find what blocks visitors, and run the tests that increase leads and sales.",
    date: "2026-10-04",
    readTime: "8 min read",
    category: "Conversion",
    accent: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    image: "/images/blog/contact-form-conversion-tips.webp",
    content: [
      {
        t: "p",
        v: "Conversion rate optimization (CRO) is the process of increasing the percentage of website visitors who take a valuable action, such as submitting a form, calling, booking, or buying. It is the multiplier on every other marketing channel. If you double your conversion rate, every pound, dollar, or rupee spent on ads, SEO, and social media returns twice as much.",
      },
      {
        t: "h2",
        v: "How to calculate your conversion rate",
      },
      {
        t: "p",
        v: "Divide the number of conversions by the number of visitors and multiply by 100. If 2,000 people visit a landing page and 60 submit the form, the conversion rate is 3%. Measure it per page, per traffic source, and per device, because the averages across a whole site hide the real problems.",
      },
      {
        t: "h2",
        v: "Find what is blocking visitors",
      },
      {
        t: "ul",
        v: [
          "Analytics: find pages with high traffic and low conversion, and steps where people drop off.",
          "Heatmaps and session recordings: see where people click, stop, and get confused.",
          "Surveys and sales calls: ask what nearly stopped them from enquiring.",
          "Speed tests: slow pages lose visitors before they see your message. See our [website speed guide](/blog/website-speed-optimization).",
        ],
      },
      {
        t: "h2",
        v: "High-impact CRO fixes",
      },
      {
        t: "ol",
        v: [
          "Make the headline say what you offer and who it is for in one sentence.",
          "Put one primary call to action above the fold, and repeat it down the page.",
          "Shorten forms. Every extra field reduces completions.",
          "Add proof near the decision point: reviews, logos, case studies, guarantees.",
          "Fix mobile experience: tap targets, load time, and readable text.",
          "Show pricing signals or ranges to filter unqualified leads and reduce hesitation.",
          "Give people more ways to contact you, including WhatsApp, phone, and chat.",
        ],
      },
      {
        t: "h2",
        v: "Run tests properly",
      },
      {
        t: "p",
        v: "A/B testing compares two versions of a page to see which converts better. Change one important thing at a time, run the test long enough to reach a reliable sample, and avoid stopping early because one version looks ahead. Low-traffic sites cannot test small changes reliably, so prioritize big, evidence-based improvements first.",
      },
      {
        t: "h2",
        v: "CRO for paid traffic",
      },
      {
        t: "p",
        v: "If you pay for clicks, improving conversion rate directly lowers your cost per lead. Send each campaign to a page that matches the ad promise. Our article on [landing pages vs homepages for PPC](/blog/landing-page-vs-homepage-ppc) explains why.",
      },
      {
        t: "p",
        v: "We build conversion-focused websites and landing pages as part of our [web design service](/services/web-design) and optimize existing ones through our [website care plans](/services/maintenance). [Ask for a free conversion review](/contact).",
      },
    ],
  },
  {
    slug: "international-seo-guide",
    title: "International SEO: how to rank in multiple countries and languages.",
    excerpt:
      "International SEO explained: choosing a URL structure, hreflang tags, localized content, and the mistakes that stop sites ranking in more than one country.",
    seoTitle: "International SEO Guide: Rank in Multiple Countries",
    seoDescription:
      "International SEO guide: URL structure, hreflang, localized content, geotargeting and common mistakes when ranking a website in multiple countries and languages.",
    date: "2026-10-03",
    readTime: "9 min read",
    category: "SEO",
    accent: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    image: "/images/blog/technical-seo-checklist.webp",
    content: [
      {
        t: "p",
        v: "International SEO is the process of optimizing your website so search engines understand which countries and languages each page is meant for, and show the right version to the right user. If you sell across borders, getting it wrong means the wrong page ranks in the wrong market, or your pages compete against each other and none ranks well.",
      },
      {
        t: "h2",
        v: "Decide if you need country targeting or language targeting",
      },
      {
        t: "p",
        v: "Language targeting serves people who speak a language wherever they live, such as Spanish content for Spain and Mexico. Country targeting serves a specific market, often because prices, shipping, laws, or terminology differ, such as separate UK and US versions in English. Many sites need a mix. Decide per market based on demand and your ability to support customers there.",
      },
      {
        t: "h2",
        v: "Choose a URL structure",
      },
      {
        t: "ul",
        v: [
          "Country-code domains (example.co.uk): strongest geographic signal, but each domain builds authority separately and costs more to maintain.",
          "Subdirectories (example.com/uk/): easiest to manage and share authority across the whole site. Often the best choice for most businesses.",
          "Subdomains (uk.example.com): flexible, but treated more like separate sites.",
        ],
      },
      {
        t: "h2",
        v: "Implement hreflang correctly",
      },
      {
        t: "p",
        v: "Hreflang tags tell search engines which language and region each page version is for, and how versions relate to each other. Common rules: every version must reference all other versions and itself, use valid language and region codes, and include an x-default for fallback. Mistakes here are frequent and silent, so audit them with a crawler.",
      },
      {
        t: "h2",
        v: "Localize, do not just translate",
      },
      {
        t: "ul",
        v: [
          "Use the words customers in each market actually search. UK and US users use different terms for the same product.",
          "Show local currency, units, phone formats, and payment methods.",
          "Reference local examples, regulations, and testimonials.",
          "Avoid automatic redirects based on IP address, which can block search engines and frustrate users. Offer a language or country selector instead.",
        ],
      },
      {
        t: "h2",
        v: "Local signals and links",
      },
      {
        t: "p",
        v: "Backlinks from sites in the target country, local business listings, and Google Business Profiles for physical locations all support rankings in that market. Set the right geographic targeting in Google Search Console where applicable and keep your contact details consistent for each country.",
      },
      {
        t: "h2",
        v: "Technical points to check",
      },
      {
        t: "ul",
        v: [
          "Fast hosting or a CDN with servers close to your key markets.",
          "Unique content for each version. Near-identical pages for similar markets can be treated as duplicates.",
          "Self-referencing canonical tags on each localized page.",
          "A sitemap that includes all language and country versions.",
        ],
      },
      {
        t: "p",
        v: "Our [SEO team](/services/seo) handles international and multilingual SEO for brands selling in several countries. For the technical foundation, start with our [technical SEO checklist](/blog/technical-seo-checklist), then [talk to us about your target markets](/contact).",
      },
    ],
  },
];
