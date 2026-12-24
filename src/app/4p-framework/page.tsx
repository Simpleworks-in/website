import type { Metadata } from "next";
import Link from "next/link";
import { ORG_ID, PERSON_ID } from "@/lib/site-schema";
import { SHARE_IMAGE } from "@/lib/share-image";
import { price } from "@/lib/programmes";

const URL = "https://www.simpleworks.in/4p-framework";
const TITLE = "The Simpleworks 4P Framework | Strategy to Execution for MSMEs";
const DESCRIPTION =
  "The Simpleworks 4P Framework is the consulting method Premraj Menon uses with founder-led MSMEs: business strategy, go-to-market, execution and OKRs, worked as one linked system.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
  },
};

const DEFINITION =
  "The Simpleworks 4P Framework is a four-pillar consulting method that takes a founder-led business from strategy through go-to-market and execution to OKRs, so the plan the founder agrees is the plan the team carries out.";

const PILLARS = [
  {
    num: "01",
    name: "Business strategy",
    line: "The smallest set of choices that matter.",
    body: "Most stalled businesses don’t lack ideas. They are avoiding a choice between three or four defensible directions. This pillar names the real choice, sets out the trade-off, and gets it decided: where the business will win, for whom, and what it will stop doing.",
    href: "/services/msme-consulting",
    linkLabel: "MSME consulting",
  },
  {
    num: "02",
    name: "Go-to-market",
    line: "How the choice reaches the customer.",
    body: "Who the business sells to, through which channels, at what price, and how the sales team is measured. The common failure is not a weak product but a business that sells only through the founder’s relationships, with no repeatable way to win the next customer.",
    href: "/services/gtm-consulting",
    linkLabel: "GTM consulting",
  },
  {
    num: "03",
    name: "Execution",
    line: "The weekly rhythm that makes the plan real.",
    body: "Named owners, a fixed weekly review and clear decision rights. When a plan does not move, the cause is usually structure, not people: nobody owns the work and nobody reviews it. This pillar puts that structure in place.",
    href: "/services/execution-consulting",
    linkLabel: "Execution consulting",
  },
  {
    num: "04",
    name: "OKRs",
    line: "Proof that the system is working.",
    body: "A few objectives each quarter, two or three measurable key results each, tied back to the choices made in the first pillar and read at the weekly review. Fewer and simpler than the textbook version, because an MSME needs decisions, not a tracker nobody opens.",
    href: "/services/okr-consulting",
    linkLabel: "OKR consulting",
  },
];

const STAGES = [
  ["Discover", "Gather the facts: conversations with the owner and team, the numbers, and what the business actually does day to day."],
  ["Diagnose", "Name the real problem behind the one the founder brought in, and test it against the evidence."],
  ["Frame", "Turn the diagnosis into three to five clear choices, with the trade-offs stated."],
  ["Execute", "Give each choice an owner, a review cadence and a measure that shows within weeks whether it is working."],
];

const FAQS = [
  {
    q: "What is the Simpleworks 4P Framework?",
    a: `${DEFINITION} Its four pillars are business strategy, go-to-market, execution and OKRs. Premraj Menon uses it with founder-led Indian MSMEs and startups with ₹10–200 crore in revenue.`,
  },
  {
    q: "What do the four Ps stand for?",
    a: "4P is the framework’s name, not an acronym. It refers to its four pillars: business strategy, go-to-market, execution and OKRs. Each pillar is worked through the same four steps: discover, diagnose, frame and execute.",
  },
  {
    q: "Why treat strategy, go-to-market, execution and OKRs as one framework?",
    a: "Because they fail when they are handled separately. A strategy no one can execute, a sales plan that ignores the strategy, or OKRs with no link to either all waste the money spent on the other parts. The 4P Framework treats the four as one chain, worked in order.",
  },
  {
    q: "How do I start working with Simpleworks using the 4P Framework?",
    a: `Most owners start with the Simple Diagnostic, a one-time review at ${price("diagnostic")}. It covers the first two steps, discover and diagnose, and you receive a written brief within a week naming what to fix first. Longer programmes then work through the pillars that matter for your business.`,
  },
];

export default function FourPFrameworkPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESCRIPTION,
        about: { "@id": `${URL}#framework` },
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "DefinedTerm",
        "@id": `${URL}#framework`,
        name: "Simpleworks 4P Framework",
        description: DEFINITION,
        url: URL,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Simpleworks Consulting methods",
          creator: { "@id": PERSON_ID },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.simpleworks.in/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://www.simpleworks.in/services" },
          { "@type": "ListItem", position: 3, name: "4P Framework", item: URL },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div>
        <section className="grid grid-cols-[2px_1fr] gap-x-10 px-6 pb-10 pt-14 md:px-14 md:pb-12 md:pt-24">
          <div className="w-[2px] bg-red" />
          <div>
            <p className="mb-6 text-[11px] font-light uppercase tracking-[0.2em] text-light">Our method</p>
            <h1 className="mb-6 text-[36px] font-bold leading-[1.1] tracking-tight-1 text-ink text-balance md:text-hero-h1">
              The Simpleworks <span className="text-red">4P Framework</span>
            </h1>
            <p className="mb-6 max-w-[640px] text-[18px] leading-[1.65] text-mid">{DEFINITION}</p>
            <p className="max-w-[640px] text-[16px] leading-[1.7] text-mid">
              4P is the framework&rsquo;s name. It stands for its four pillars, below.
            </p>
          </div>
        </section>

        <section className="border-t border-rule px-6 py-14 md:px-14 md:py-20">
          <h2 className="mb-4 text-[32px] font-bold leading-[1.15] tracking-tight text-ink">
            Four pillars, <span className="text-red">one chain</span>
          </h2>
          <p className="mb-10 max-w-[640px] text-[16px] leading-[1.7] text-mid">
            Most firms sell strategy, sales, execution and OKRs as separate jobs, each with its own report.
            The 4P Framework works them in order, as one system. Break the chain at any link and the work on
            the others is lost.
          </p>
          <ol className="max-w-[880px]">
            {PILLARS.map((p) => (
              <li key={p.num} className="grid gap-x-10 border-t border-rule py-8 md:grid-cols-[80px_1fr]">
                <p className="mb-2 text-[15px] text-red md:mb-0">{p.num}</p>
                <div>
                  <h3 className="mb-1 text-[22px] font-bold leading-snug text-ink">{p.name}</h3>
                  <p className="mb-3 text-[16px] italic text-mid">{p.line}</p>
                  <p className="mb-3 text-[16px] leading-[1.7] text-mid">{p.body}</p>
                  <Link href={p.href} className="text-[15px] text-red underline hover:no-underline">
                    {p.linkLabel} →
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-rule px-6 py-14 md:px-14 md:py-20">
          <h2 className="mb-4 text-[32px] font-bold leading-[1.15] tracking-tight text-ink">
            The same four steps <span className="text-red">inside every pillar</span>
          </h2>
          <p className="mb-10 max-w-[640px] text-[16px] leading-[1.7] text-mid">
            Each pillar is worked the same way, so the owner and the team learn one pattern and can run it
            without us once the engagement ends.
          </p>
          <dl className="grid max-w-[880px] gap-x-10 gap-y-8 md:grid-cols-2">
            {STAGES.map(([name, text]) => (
              <div key={name} className="border-t border-rule pt-5">
                <dt className="mb-2 text-[19px] font-bold text-ink">{name}</dt>
                <dd className="text-[16px] leading-[1.7] text-mid">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-rule px-6 py-14 md:px-14 md:py-20">
          <h2 className="mb-8 text-[32px] font-bold leading-[1.15] tracking-tight text-ink">
            Questions about <span className="text-red">the 4P Framework</span>
          </h2>
          <div className="max-w-[760px]">
            {FAQS.map((f) => (
              <div key={f.q} className="border-t border-rule py-6">
                <h3 className="mb-3 text-[19px] font-bold leading-snug text-ink">{f.q}</h3>
                <p className="text-[16px] leading-[1.7] text-mid">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px]">
            <Link
              href="/blog/business-strategy-consulting-for-indian-msm-es-how-the-simpleworks-4-p-framework-turns-problems-into-plans"
              className="text-red underline hover:no-underline"
            >
              Read the longer article on the 4P Framework →
            </Link>
          </p>
        </section>

        <section className="border-t border-rule px-6 py-14 md:px-14 md:py-20">
          <h2 className="mb-4 text-[40px] font-bold leading-[1.1] tracking-tight text-ink">
            Start with <span className="text-red">the Diagnostic.</span>
          </h2>
          <p className="mb-8 max-w-[480px] text-[16px] leading-[1.7] text-mid">
            A one-time review at {price("diagnostic")}, with a written brief within a week that names what to
            fix first.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/services/small-business-consulting"
              className="inline-block whitespace-nowrap rounded-[1px] border border-red px-9 py-4 font-serif text-[15px] text-red transition-colors hover:bg-red hover:text-white"
            >
              About the Diagnostic
            </Link>
            <Link href="/contact" className="text-[15px] text-red underline hover:no-underline">
              Or talk to Premraj first →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
