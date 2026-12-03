import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FACTS } from "../../../content/facts";
import { whatsappPageName } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { PRICES } from "@/lib/programmes";
import { coachFaqIds, getFaqs } from "@/lib/faqs";
import { SHARE_IMAGE } from "@/lib/share-image";

// /msme-business-coach, v4 (handover 2 Dec 2026): recognise the problem, show
// how we solve it (the 4P framework in owner language), prove it with the
// client story told through the same areas. Prices live on /programmes only.

const WA_PAGE = whatsappPageName("/msme-business-coach");

const TITLE = "MSME Business Coach in India | Simpleworks, Bangalore";
const DESCRIPTION =
  "MSME business coach for owners across India: one-to-one, in person in Bangalore or online. Premraj Menon, 39 years' experience.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords:
    "MSME business coach, MSME business coach India, business coach for MSME, MSME mentor India, business mentor for small business India, MSME coaching Bengaluru",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.simpleworks.in/msme-business-coach",
  },
  openGraph: {
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.simpleworks.in/msme-business-coach",
    siteName: "Simpleworks Consulting",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FOUR_P_POST =
  "/blog/business-strategy-consulting-for-indian-msm-es-how-the-simpleworks-4-p-framework-turns-problems-into-plans";

const STATS = [
  { num: "30 yrs", label: "In large companies, rising to Chief Operating Officer with full P&L" },
  { num: "Last 10 yrs", label: "Working in his own MSME" },
  { num: "~3,000", label: "MSME dealers and distributors coached in his career" },
  { num: "1-to-1", label: "No group batches. No juniors." },
];

const PAIN_QUOTES = [
  "“Sales have stopped growing.”",
  "“We sell more, but we earn less.”",
  "“The market has changed on us.”",
  "“Every decision still comes back to my desk.”",
  "“I have plans, but things don’t get done.”",
  "“Two or three customers carry the whole business.”",
];

const AREA_COLUMNS = ["If this is you", "The usual cause", "What we do", "What you’ll have"];

const AREAS = [
  {
    area: "Direction",
    pillar: "Business Strategy",
    owner: "“Sales have stopped growing, or we sell more but earn less.”",
    cause: "Growing in the wrong places, or pricing without knowing the margin.",
    action: "Cost each customer and product, then decide what to push and what to stop.",
    link: null,
    result: "A clear list of where growth and profit really come from.",
  },
  {
    area: "Customers",
    pillar: "Go-to-Market",
    owner: "“A few customers or distributors carry the business.”",
    cause: "One narrow buyer base and one route to market.",
    action: "Map a wider list of buyers and open a second route to market.",
    link: { label: "Go-to-market consulting →", href: "/services/gtm-consulting" },
    result: "New customers beyond the anchors.",
  },
  {
    area: "Follow-through",
    pillar: "Execution Enablement",
    owner: "“I have plans, but things don’t get done.”",
    cause: "No weekly rhythm and no clear owners.",
    action: "Set a weekly review and name an owner for every action.",
    link: { label: "Execution consulting →", href: "/services/execution-consulting" },
    result: "Decisions that move without you chasing them.",
  },
  {
    area: "Focus",
    pillar: "OKRs",
    owner: "“Everyone is busy, but not on the same things.”",
    cause: "Too many priorities competing for the same team.",
    action: "Cut the list to a few goals, tracked every week.",
    link: { label: "OKR consulting →", href: "/services/okr-consulting" },
    result: "A team working on the same three things.",
  },
];

const STORY = [
  {
    label: "The problem",
    pillar: null,
    text: "Revenue flat for two years. Two anchor customers took most of the output, so every price talk and every late payment hit hard.",
  },
  {
    label: "Direction",
    pillar: "Business Strategy",
    text: "We named the real constraint: dependence on two customers, not effort or demand.",
  },
  {
    label: "Customers",
    pillar: "Go-to-Market",
    text: "We rebuilt the go-to-market plan and mapped a far wider list of potential buyers. We opened the aftermarket through Bangalore distributors on cash-and-carry, to ease cash flow. The business also registered on Udyam, so B2B buyers come under the MSMED Act's 45-day payment rule.",
  },
  {
    label: "What’s changed so far",
    pillar: null,
    text: "New B2B customers are signing on beyond the two anchors, and the first aftermarket distributor is on board.",
  },
];

// The problem first, then who it is for. Bullet 3 keeps the exact phrase
// "business coaching for manufacturing" (v4 keyword table).
const FIT_BULLETS = [
  "Growth has stalled, margins are thinning, or you are still the centre of every decision.",
  "A founder-led MSME or SME above about ₹10 crore, with a team that can act on the advice.",
  "Business coaching for manufacturing owners, as well as traders, distributors and service firms.",
  "Family businesses preparing the next generation to take over.",
];

// The five-stage section is kept as live (handover section 7); only the
// prices that sat in the same section were removed.
const STEPS = [
  { label: "01 · Diagnostic", title: "Discover", subline: "Understand your business from the inside" },
  { label: "02 · Diagnostic", title: "Diagnose", subline: "Find the real constraint" },
  { label: "03 · Coaching", title: "Frame the recommendation", subline: "A clear path forward" },
  { label: "04 · Coaching", title: "Execution cadence", subline: "Run the plan together" },
  { label: "05 · Coaching", title: "Set accountability", subline: "OKRs that keep you on track" },
];

const DIFFERENT = [
  "Only your business. No group batches.",
  "Senior experience in the room, never a junior.",
  "A plan and the follow-through, not just advice.",
  "A fixed fee, agreed before we start.",
];

const NEXT_STEPS = [
  {
    title: "You message on WhatsApp",
    text: "Tell us a little about the business and the problem you want solved.",
  },
  {
    title: "Premraj replies in one business day",
    text: "He sets up a quick introductory call to understand where you are.",
  },
  {
    title: "You choose the format",
    text: "If there is a fit, you know the fee and the end date before we begin.",
  },
];

// One source for the visible FAQ and the FAQPage JSON-LD.
const FAQS = getFaqs(coachFaqIds);

const BLOG_LINKS = [
  {
    title: "What Does an MSME Business Coach Actually Do?",
    excerpt:
      "The role explained clearly — what a coach does, what they don’t do, and how it differs from consulting, training, and mentorship.",
    href: "/blog/what-does-an-msme-business-coach-actually-do",
  },
  {
    title: "How to Choose the Right MSME Business Coach in India",
    excerpt:
      "A practical guide for founders — the questions to ask, the red flags to watch for, and what experience actually matters in this context.",
    href: "/blog/how-to-choose-the-right-msme-business-coach-in-india",
  },
  {
    title: "Business Coach vs Consultant: What Indian MSMEs Actually Need",
    excerpt:
      "The difference between coaching and consulting — and why most Indian MSME founders need elements of both, not a choice between them.",
    href: "/blog/business-coach-vs-consultant-what-indian-msm-es-actually-need",
  },
  {
    title: "The Difference Between Business Coach and Mentor Isn’t Skill  - It’s Stage",
    excerpt:
      "Why founders need a coach at one stage and a mentor at another, and how to tell which stage you're in.",
    href: "/blog/the-difference-between-business-coach-and-mentor-isn-t-skill-it-s-stage",
  },
  {
    title: "How to Make Your Business Run Without the Owner",
    excerpt:
      "Why owners delegate tasks but keep decisions, and how moving decision rights is what finally lets the business run without you.",
    href: "/blog/how-to-make-your-business-run-without-the-owner",
  },
  {
    title: "Business Coach for MSME and Small Business Owners - 4 Fixes",
    excerpt:
      "Pricing, revenue, systems and team — the four fixes a stalled small business needs, and why they only work in that order.",
    href: "/blog/business-coach-for-msme-and-small-business-owners-4-fixes",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "One-to-one MSME business coaching",
  serviceType: "Business coaching",
  url: "https://www.simpleworks.in/msme-business-coach",
  provider: {
    "@type": "ProfessionalService",
    name: "Simpleworks Consulting",
    url: "https://www.simpleworks.in",
    telephone: "+91 90360 99000",
    email: "pm@simpleworks.in",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Marathahalli, Bengaluru",
      postalCode: "560037",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  },
  areaServed: [
    { "@type": "City", name: "Bengaluru" },
    { "@type": "Country", name: "India" },
  ],
  offers: [
    {
      "@type": "Offer",
      name: "The Simple Diagnostic",
      description:
        "One problem you name: a three-hour working session, a written brief and a one-hour walkthrough. In person or online. Paid after the engagement.",
      price: String(PRICES.diagnostic),
      priceCurrency: "INR",
      url: "https://www.simpleworks.in/business-growth-review",
    },
    {
      "@type": "Offer",
      name: "The Simple Counsel",
      description:
        "In person in Bangalore. Two sessions a month, WhatsApp access and a quarterly review with the leadership team. Three-month minimum.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(PRICES.counsel),
        priceCurrency: "INR",
        unitText: "MONTH",
      },
      url: "https://www.simpleworks.in/programmes",
    },
    {
      "@type": "Offer",
      name: "The Simple Advisory",
      description:
        "Online across India. Two 90-minute sessions a month with a written summary after each. Three-month minimum. Paid at the end of each month.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(PRICES.advisory),
        priceCurrency: "INR",
        unitText: "MONTH",
      },
      url: "https://www.simpleworks.in/programmes",
    },
  ],
};

const WRAP = "max-w-[1200px] mx-auto px-4 md:px-10";
const SECTION = "border-t border-rule py-14 md:py-[88px]";
const EYEBROW =
  "text-[11px] md:text-[13px] uppercase tracking-widest font-light text-light mb-4";
const H2 =
  "text-[28px] leading-[1.18] md:text-[36px] font-bold tracking-tight-1 text-ink";
const H2_SMALL =
  "text-[26px] leading-[1.2] md:text-[30px] font-bold tracking-tight-1 text-ink";
const BODY = "text-[16px] md:text-[17px] text-mid leading-[1.78]";
const TEXT_LINK = "text-red hover:underline";
const COL_LABEL = "text-[11px] uppercase tracking-widest text-ink";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className={EYEBROW}>{children}</p>;
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export default function MsmeBusinessCoachPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* 1. HERO + STATS */}
      <section id="hero" className="py-10 md:py-14">
        <div className={WRAP}>
          <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:gap-12">
            <div className="md:basis-[55%]">
              <h1 className="text-eyebrow-lg tracking-wide-8 uppercase text-light mb-6 md:mb-8">
                Business Coach for MSME Owners in India
              </h1>
              <p className="text-[38px] leading-[1.1] md:text-[56px] md:leading-[1.08] font-bold tracking-tight-1 text-ink mb-6">
                Is your business{" "}
                <span className="text-red">not growing the way it should?</span>
              </p>
              <p className="text-[16px] md:text-[18px] italic text-mid leading-[1.65] mb-4">
                Growth stalled and every decision still lands on your desk?
              </p>
              <p className={`${BODY} mb-8 max-w-[640px]`}>
                Premraj Menon, a former Chief Operating Officer with 30 years in
                large companies and the last 10 years working in his own MSME,
                works with you one-to-one to pinpoint your real business
                problem, build a practical growth plan and carry it out with
                your team. Business coaching in India for founders in the
                ₹10–200 crore range: in person in Bangalore, or online across
                India.
              </p>
              <div className="mb-3">
                <WhatsAppButton pageName={WA_PAGE} dataCta="hero" />
              </div>
              <p className="text-[14px] text-light mb-6">
                Premraj replies personally. No pitch, no commitment.
              </p>
              <div className="flex items-center gap-4 mb-4">
                <Image
                  src="/images/landing/prem-menon-portrait.webp"
                  alt="Premraj Menon"
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-full object-cover object-top"
                />
                <p className="text-[15px] leading-snug text-mid">
                  <strong className="font-bold text-ink">Premraj Menon</strong>{" "}
                  · Founder, Simpleworks Consulting
                </p>
              </div>
              <p className="text-[14px] text-light">
                In-person coaching in Bangalore &nbsp;·&nbsp; Online advisory
                calls across India
              </p>
            </div>
            <div className="md:basis-[45%]">
              <Image
                src="/images/msme-business-coach/hero-founder-factory-floor.webp"
                alt="Illustration of a founder standing with arms crossed on a factory floor, with machining centres and workers behind him"
                width={944}
                height={1136}
                sizes="(min-width: 1280px) 520px, (min-width: 768px) 42vw, 90vw"
                className="w-full max-w-[420px] md:max-w-[520px] md:ml-auto mx-auto h-auto"
                priority
              />
            </div>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-rule pt-7 min-[900px]:flex min-[900px]:justify-between min-[900px]:gap-8">
            {STATS.map((s, i) => (
              <li
                key={s.num}
                className={`max-w-[230px] ${
                  i === STATS.length - 1 ? "min-[900px]:text-right" : ""
                }`}
              >
                <p className="text-[28px] font-bold leading-[1.2] text-red">
                  {s.num}
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-light">
                  {s.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. RECOGNISE */}
      <section id="signs" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-10">
            <Eyebrow>Recognise any of these?</Eyebrow>
            <h2 className={H2}>
              If you nod at one, <span className="text-red">we should talk.</span>
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 min-[960px]:grid-cols-3">
            {PAIN_QUOTES.map((quote) => (
              <li
                key={quote}
                className="border-t border-ink pt-[18px] text-[18px] leading-[1.5] text-ink"
              >
                {quote}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <WhatsAppButton pageName={WA_PAGE} dataCta="recognise" />
          </div>
        </div>
      </section>

      {/* 3. HOW WE HELP: the 4P framework in owner language */}
      <section id="how" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-10">
            <Eyebrow>How we help</Eyebrow>
            <h2 className={`${H2} mb-4`}>
              Growth usually stalls in{" "}
              <span className="text-red">one of four places.</span>
            </h2>
            <p className={BODY}>
              Whether you run an MSME or a growing SME, the problem usually
              sits in one of four places. Our work follows the Simpleworks{" "}
              <Link href={FOUR_P_POST} className={TEXT_LINK}>
                4P framework
              </Link>
              : four pillars that fit together. In the first conversation we
              find which one is yours.
            </p>
          </div>

          <div className="border-t border-ink">
            <div
              aria-hidden="true"
              className={`hidden min-[900px]:grid grid-cols-[1.15fr_1fr_1.15fr_1fr] gap-8 py-3.5 ${COL_LABEL}`}
            >
              {AREA_COLUMNS.map((c) => (
                <div key={c}>{c}</div>
              ))}
            </div>
            {AREAS.map((row, i) => (
              <div
                key={row.area}
                className={`grid grid-cols-1 gap-3.5 py-[26px] min-[900px]:grid-cols-[1.15fr_1fr_1.15fr_1fr] min-[900px]:gap-8 ${
                  i > 0 ? "border-t border-rule" : "min-[900px]:border-t min-[900px]:border-rule"
                }`}
              >
                <div>
                  <p className={`${COL_LABEL} mb-1 min-[900px]:hidden`}>{AREA_COLUMNS[0]}</p>
                  <h3 className="text-[20px] md:text-[24px] font-bold leading-[1.3] text-red">
                    {row.area}
                  </h3>
                  <p className="text-[13px] text-light mb-2.5">{row.pillar}</p>
                  <p className="text-[16px] leading-[1.5] text-ink">{row.owner}</p>
                </div>
                <div>
                  <p className={`${COL_LABEL} mb-1 min-[900px]:hidden`}>{AREA_COLUMNS[1]}</p>
                  <p className="text-[16px] leading-[1.7] text-mid">{row.cause}</p>
                </div>
                <div>
                  <p className={`${COL_LABEL} mb-1 min-[900px]:hidden`}>{AREA_COLUMNS[2]}</p>
                  <p className="text-[16px] leading-[1.7] text-mid">{row.action}</p>
                  {row.link && (
                    <Link
                      href={row.link.href}
                      className={`${TEXT_LINK} mt-2 inline-block text-[15px]`}
                    >
                      {row.link.label}
                    </Link>
                  )}
                </div>
                <div>
                  <p className={`${COL_LABEL} mb-1 min-[900px]:hidden`}>{AREA_COLUMNS[3]}</p>
                  <p className="text-[16px] leading-[1.7] text-mid">{row.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLIENT STORY, told through the same areas */}
      <section id="story" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-10">
            <Eyebrow>Client story</Eyebrow>
            <h2 className={H2}>
              How the framework worked for{" "}
              <span className="text-red">one manufacturer.</span>
            </h2>
          </div>
          <div className="grid gap-10 min-[900px]:grid-cols-[2fr_3fr] min-[900px]:gap-[72px]">
            <figure className="m-0">
              <Image
                src="/images/stories/automobile-components-manufacturer/image.webp"
                alt="Watercolour illustration of a red car"
                width={475}
                height={360}
                sizes="(min-width: 900px) 40vw, 100vw"
                className="w-full max-w-[475px] h-auto mix-blend-multiply"
              />
              <figcaption className="mt-3.5">
                <span className="block mb-1.5 text-[11px] uppercase tracking-widest text-light">
                  Automobile components manufacturer · Bangalore
                </span>
                <span className="text-[14px] text-light">
                  Client details are confidential.
                </span>
              </figcaption>
            </figure>
            <div>
              <dl className="m-0">
                {STORY.map((row, i) => (
                  <div
                    key={row.label}
                    className={`grid gap-1.5 py-5 sm:grid-cols-[190px_1fr] sm:gap-6 border-t ${
                      i === 0 ? "border-ink" : "border-rule"
                    }`}
                  >
                    <dt
                      className={`text-[16px] font-bold ${
                        row.pillar ? "text-red" : "text-ink"
                      }`}
                    >
                      {row.label}
                      {row.pillar && (
                        <small className="block text-[13px] font-normal text-light">
                          {row.pillar}
                        </small>
                      )}
                    </dt>
                    <dd
                      className={`m-0 text-[16px] md:text-[17px] leading-[1.7] ${
                        i === STORY.length - 1 ? "text-ink" : "text-mid"
                      }`}
                    >
                      {row.text}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8">
                <Link href="/client-success-stories" className={`${TEXT_LINK} text-[15px]`}>
                  Read client success stories →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHO YOU'LL WORK WITH */}
      <section id="premraj" className={SECTION}>
        {/* Desktop: heading on top-left; photo and WhatsApp below it; the
            text starts level with the photo, in the right column. */}
        <div className={`${WRAP} grid gap-y-8 min-[900px]:grid-cols-2 min-[900px]:gap-x-[72px]`}>
          <div className="min-[900px]:col-start-1 min-[900px]:row-start-1">
            <Eyebrow>Who you&rsquo;ll work with</Eyebrow>
            <h2 className={H2}>
              You work directly with <span className="text-red">Premraj.</span>
            </h2>
          </div>
          <div className="min-[900px]:col-start-1 min-[900px]:row-start-2">
            <Image
              src="/images/landing/prem-menon-portrait.webp"
              alt="Watercolour portrait of Premraj Menon"
              width={1024}
              height={1024}
              sizes="(min-width: 900px) 320px, 70vw"
              className="w-full max-w-[320px] h-auto mix-blend-multiply"
            />
            <div className="mt-6">
              <WhatsAppButton pageName={WA_PAGE} dataCta="bio" />
            </div>
          </div>
          <div className="flex flex-col gap-4 min-[900px]:col-start-2 min-[900px]:row-start-2">

            <p className={BODY}>
              30 years in large companies, rising to Chief Operating Officer
              with full P&amp;L, and the last 10 years working in his own MSME.
              Around 3,000 MSME dealers and distributors coached on business
              performance. Every session is with Premraj, never a junior.
            </p>
            <p className="text-[14px] text-light">
              Credentials from IIM Bangalore and the Ross School of Business,
              University of Michigan.
            </p>
            <p>
              <Link href="/about" className={`${TEXT_LINK} text-[15px]`}>
                About Premraj →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 6. THE RIGHT FIT */}
      <section id="fit" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-10">
            <Eyebrow>Who this is for</Eyebrow>
            <h2 className={H2}>
              Is this programme the right fit for{" "}
              <span className="text-red">your business?</span>
            </h2>
          </div>
          <div className="grid gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-[72px]">
            <div>
              <ul className="list-disc pl-[22px] marker:text-red">
                {FIT_BULLETS.map((item) => (
                  <li key={item} className="py-1.5 text-[16px] md:text-[17px] leading-[1.6] text-mid">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[16px] md:text-[17px] leading-[1.7] text-ink">
                Not a fit: a business below about ₹10 crore, or an owner who
                wants a seminar, a group batch or a report left on a desk.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-[20px] md:text-[24px] font-bold leading-[1.3] text-ink">
                A business coach in Bangalore, and online across India
              </h3>
              <p className={BODY}>
                In person across Bangalore, with weekly visits where the work
                needs it. Online for founders anywhere in India. Fixed fees,
                agreed before we start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS (five stages, kept as live; prices removed) */}
      <section id="how-it-works" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-10">
            <Eyebrow>How it works</Eyebrow>
            <h2 className={H2}>
              A structured engagement —{" "}
              <span className="text-red">built around your business.</span>
            </h2>
          </div>

          <ol className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 min-[960px]:grid-cols-5">
            {STEPS.map((step) => (
              <li key={step.title} className="border-t border-rule pt-4">
                <p className="text-[11px] uppercase tracking-widest font-light text-light mb-2">
                  {step.label}
                </p>
                <h3 className="text-[17px] font-bold text-ink leading-snug mb-1">
                  {step.title}
                </h3>
                <p className="text-[15px] text-mid leading-snug">{step.subline}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] leading-[1.7] text-mid max-w-[860px]">
            Not sure how to tell a real fit from a generic one? Read{" "}
            <Link
              href="/blog/how-to-choose-the-right-msme-business-coach-in-india"
              className={TEXT_LINK}
            >
              how to choose the right MSME business coach
            </Link>{" "}
            for the five questions worth asking before you commit.
          </p>
        </div>
      </section>

      {/* 8. TWO EXPLAINERS */}
      <section id="role" className={SECTION}>
        <div className={`${WRAP} grid gap-12 min-[900px]:grid-cols-2 min-[900px]:gap-[72px]`}>
          <div>
            <h2 className={`${H2_SMALL} mb-3.5`}>
              What does an MSME business coach{" "}
              <span className="text-red">actually do?</span>
            </h2>
            <p className={BODY}>
              A business coach works on your business with you, week by week.
              Premraj finds the real problem, builds a plan you can run and
              keeps you accountable while your team carries it out. A
              consultant often hands over a report. A coach stays until the
              work gets done.
            </p>
          </div>
          <div id="why">
            <h2 className={`${H2_SMALL} mb-3.5`}>
              What makes a one-to-one MSME business coach{" "}
              <span className="text-red">different</span>
            </h2>
            <ul>
              {DIFFERENT.map((item, i) => (
                <li
                  key={item}
                  className={`border-t py-3.5 text-[16px] md:text-[17px] text-mid ${
                    i === 0 ? "border-ink" : "border-rule"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. FAQ (visible list and FAQPage JSON-LD share one source) */}
      <section id="faq" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-10">
            <Eyebrow>Questions</Eyebrow>
            <h2 className={H2}>
              What owners ask <span className="text-red">before the first call.</span>
            </h2>
          </div>
          <div>
            {FAQS.map((item, i) => (
              <details
                key={item.id}
                open={i === 0}
                className={`group border-t py-[18px] ${i === 0 ? "border-ink" : "border-rule"}`}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-[17px] md:text-[18px] font-bold leading-snug text-ink">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[24px] leading-none text-red transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <div
                  className={`${BODY} mt-3 max-w-[760px] [&_a]:text-red [&_a]:underline hover:[&_a]:no-underline`}
                  dangerouslySetInnerHTML={{
                    __html: item.aHtml ?? `<p>${escapeHtml(item.a)}</p>`,
                  }}
                />
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHAT HAPPENS AFTER YOU MESSAGE */}
      <section id="next-step" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-10">
            <Eyebrow>What happens next</Eyebrow>
            <h2 className={H2}>
              What happens after <span className="text-red">you message.</span>
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-7 min-[800px]:grid-cols-3 min-[800px]:gap-10">
            {NEXT_STEPS.map((step, i) => (
              <li key={step.title} className="border-t border-ink pt-[18px]">
                <span className="mb-2 block text-[13px] uppercase tracking-widest text-light">
                  Step {i + 1}
                </span>
                <h3 className="mb-2 text-[20px] font-bold leading-[1.3] text-ink">
                  {step.title}
                </h3>
                <p className={BODY}>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link href="/programmes" className={`${TEXT_LINK} text-[15px]`}>
              See Pricing →
            </Link>
          </p>
        </div>
      </section>

      {/* 11. CLOSING CTA */}
      <section id="book" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[760px]">
            <h2 className={H2}>
              Start with an <span className="text-red">introductory call.</span>
            </h2>
            <p className={`${BODY} mt-4 mb-7`}>
              Let&rsquo;s have a quick introductory call. Tell us a little
              about the business on WhatsApp, and Premraj replies within one
              business day.
            </p>
            <WhatsAppButton pageName={WA_PAGE} dataCta="final-cta" />
            <p className="mt-6 text-[14px] text-light">
              Or call{" "}
              <a href="tel:+919036099000" className={TEXT_LINK}>
                {FACTS.phone}
              </a>{" "}
              ·{" "}
              <a href={`mailto:${FACTS.email}`} className={TEXT_LINK}>
                {FACTS.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 12. READ MORE (kept as live) */}
      <section id="read" className={SECTION}>
        <div className={WRAP}>
          <div className="max-w-[720px] mb-8 md:mb-10">
            <Eyebrow>From our blog</Eyebrow>
            <h2 className={`${H2} mb-5`}>
              <span className="text-red">Read more</span> on MSME business
              coaching
            </h2>
            <p className={BODY}>
              If you&rsquo;re still figuring out whether coaching is right for
              your business, these articles go deeper on the questions founders
              ask most.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
            {BLOG_LINKS.map((post, i) => (
              <article
                key={post.href}
                className={`flex flex-col border-t border-ink pt-5 lg:col-span-2 ${
                  BLOG_LINKS.length % 2 === 1 && i === BLOG_LINKS.length - 1
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <h3 className="text-[19px] font-bold leading-snug mb-3">
                  <Link href={post.href} className="text-ink hover:text-red">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-[15px] text-mid leading-relaxed mb-5">
                  {post.excerpt}
                </p>
                <Link
                  href={post.href}
                  className="mt-auto text-[14px] text-red hover:underline"
                >
                  Read article →
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-10">
            <Link href="/blog" className={`${TEXT_LINK} text-[16px]`}>
              All articles on the blog →
            </Link>
          </p>
        </div>
      </section>

      {/* FLOATING WHATSAPP (phones only) */}
      <FloatingWhatsApp
        pageName={WA_PAGE}
        heroId="hero"
        hideWhileVisibleId="book"
      />
    </div>
  );
}
