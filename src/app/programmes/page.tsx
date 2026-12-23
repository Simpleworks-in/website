import Link from "next/link";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import FaqList from "@/components/FaqList";
import ContactWays from "@/components/ContactWays";
import type { RedHeading } from "@/content/home";
import { COVERS, CUSTOM, GROUPS, QUESTIONS, START, SWITCH_LABEL, TERMS, TOP, TRAVEL, WORTH } from "@/content/pricing";
import { whatsappPageName } from "@/lib/whatsapp";
import { SHARE_IMAGE } from "@/lib/share-image";
import { faqs } from "./faqs";
import PriceCard from "./PriceCard";
import s from "../home.module.css";
import c from "./pricing.module.css";

// /programmes, menu label "Pricing" (handover, 23 Dec 2026): what do I pay,
// what do I get, is it worth it, is the fee negotiable. Fees: lib/programmes.ts.
// Keep the ids simple-diagnostic, simple-reset, simple-counsel, simple-advisory
// and custom-engagement: people may have saved links to them.

const WA_PAGE = whatsappPageName("/programmes");

const TITLE = "Business Consultant Fees in India | Simpleworks Consulting";
const DESCRIPTION =
  "Business consultant and coach fees for MSMEs and SMEs in Bangalore and India. Four fixed-fee programmes with Premraj Menon. Same fee for every owner.";
const URL = "https://www.simpleworks.in/programmes";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Simpleworks Consulting",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const schemaMarkup = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.simpleworks.in" },
      { "@type": "ListItem", position: 2, name: "Programmes", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Fixed-fee business consulting programmes for MSMEs",
    serviceType: "Management consulting",
    url: URL,
    provider: { "@id": "https://www.simpleworks.in/#organization" },
    areaServed: { "@type": "Country", name: "India" },
  },
];

const PAD = "px-6 md:pr-[60px] md:pl-[132px]";
const SECTION = `reveal py-14 md:py-[72px] ${PAD} border-t-[0.5px] border-rule`;
const NEW_SECTION = `${SECTION} ${s.sec}`;

function Title({ eyebrow, heading }: { eyebrow: string; heading: RedHeading }) {
  return (
    <>
      <p className={s.eb}>{eyebrow}</p>
      <h2 className={s.h}>
        {heading.text} <span className={s.r}>{heading.red}</span>
      </h2>
    </>
  );
}

function Name({ word }: { word: string }) {
  return (
    <h3>
      Simple <span className="text-red">{word}</span>
    </h3>
  );
}

export default function ProgrammesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }} />

      {/* ── 1. FEES AND PRICE CARDS ── */}
      <section id="pricing" className={`${s.sec} ${c.top} px-6 pt-11 pb-14 md:pt-14 md:pb-[72px] md:pr-[60px] md:pl-[132px] min-[1200px]:pl-[60px]`}>
        <h1>{TOP.h1}</h1>
        <p className={c.hl}>
          {TOP.large.text} <span className={s.r}>{TOP.large.red}</span>
        </p>
        <p className={c.big}>{TOP.text}</p>

        <div className={c.price4}>
          {GROUPS.map((group) => (
            <div key={group.title} className={c.grp}>
              <h2>
                {group.title} <span>{group.sub}</span>
              </h2>
              {group.cards.map((card) => (
                <PriceCard key={card.anchor} card={card} pageName={WA_PAGE} coversLabel={TOP.covers} switchLabel={SWITCH_LABEL} />
              ))}
            </div>
          ))}
        </div>

        <article className={c.cus} id="custom-engagement">
          <div>
            <Name word={CUSTOM.word} />
            <p>{CUSTOM.text}</p>
          </div>
          <WhatsAppButton pageName={WA_PAGE} dataCta={CUSTOM.dataCta} message={CUSTOM.message} />
        </article>

        <ul className={c.terms}>
          {TERMS.map((term) => (
            <li key={term}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z"
                  fill="currentColor"
                />
              </svg>
              <span>{term}</span>
            </li>
          ))}
        </ul>
        <p className={c.travel}>{TRAVEL}</p>
      </section>

      {/* ── 2. WHAT EACH PROGRAMME COVERS ── */}
      <section id="covers" className={NEW_SECTION}>
        <Title eyebrow={COVERS.eyebrow} heading={COVERS.heading} />
        <p className={c.big}>{COVERS.lead}</p>
        {COVERS.boxes.map((box) => (
          <article key={box.id} id={box.id} className={c.cov}>
            <div>
              <Name word={box.word} />
              <p className={c.line}>{box.line}</p>
              <p className={c.fee}>
                {box.prices.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              {box.links.length > 0 && (
                <p className={c.lnk}>
                  {box.links.map((link) => (
                    <Link key={link.href} href={link.href} className={s.lk}>
                      {link.label} &rarr;
                    </Link>
                  ))}
                </p>
              )}
            </div>
            <dl>
              {COVERS.labels.map((label, i) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{box.answers[i]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      {/* ── 3. IS IT WORTH IT? ── */}
      <section id="worth" className={NEW_SECTION}>
        <Title eyebrow={WORTH.eyebrow} heading={WORTH.heading} />
        <div className={c.sum}>
          <div className={c.bx}>
            <h3>{WORTH.askTitle}</h3>
            <ul className={c.ask}>
              {WORTH.ask.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className={c.bx}>
            <h3>{WORTH.costTitle}</h3>
            <dl className={c.calc}>
              {[...WORTH.rows, WORTH.share].map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className={c.honest}>
          {WORTH.honest.before} <b className={s.r}>{WORTH.honest.red}</b> {WORTH.honest.after}
        </p>
      </section>

      {/* ── 4. QUESTIONS ── */}
      <section id="faq" className={SECTION}>
        <div className="mb-10">
          <p className="text-[11px] md:text-[13px] uppercase tracking-widest text-light leading-[1.6] mb-4 md:mb-5">
            {QUESTIONS.eyebrow}
          </p>
          <h2 className="text-[28px] md:text-[36px] leading-[1.18] font-bold tracking-tight-1">
            {QUESTIONS.heading.text} <span className="text-red">{QUESTIONS.heading.red}</span>
          </h2>
        </div>
        <FaqList items={faqs} openCount={2} />
        <Link href={QUESTIONS.all.href} className="text-red hover:underline w-fit inline-block mt-8">
          {QUESTIONS.all.label} &rarr;
        </Link>
      </section>

      {/* ── 5. HOW TO START ── */}
      <section id="book" className={NEW_SECTION}>
        <Title eyebrow={START.eyebrow} heading={START.heading} />
        <div className={`${s.cbox} ${s.wbox} ${c.start}`}>
          <p>{START.text}</p>
          <WhatsAppButton pageName={WA_PAGE} dataCta={START.dataCta} message={START.message} large />
          <ContactWays calendar={START.calendar} callTerm={START.callTerm} emailTerm={START.emailTerm} />
        </div>
      </section>

      <Reveal />
    </>
  );
}
