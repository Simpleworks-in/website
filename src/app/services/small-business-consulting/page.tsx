import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { ProblemButton, ProblemProvider, ProblemStart } from "@/components/ProblemChoice";
import Reveal from "@/components/Reveal";
import type { RedHeading } from "@/content/home";
import { ASK_AGAIN, BELOW, BOOK, BRIEF, DEAL, FAQ, HERO, PROBLEMS, SIGNS, STORY, WHO } from "@/content/small-business";
import { PRICES } from "@/lib/programmes";
import { SHARE_IMAGE } from "@/lib/share-image";
import { ORG_ID } from "@/lib/site-schema";
import { whatsappPageName } from "@/lib/whatsapp";
import s from "../../home.module.css";
import c from "../../msme-business-coach/coach.module.css";
import m from "../msme-consulting/msme.module.css";
import b from "./small-business.module.css";
import ProblemPicker from "./ProblemPicker";

// /services/small-business-consulting (handover, 24 Dec 2026): sells one thing,
// the half-day Diagnostic on one problem. The problem tapped near the top goes
// into the WhatsApp message (components/ProblemChoice.tsx). Copy lives in
// content/small-business.ts.

const WA_PAGE = whatsappPageName("/services/small-business-consulting");

const PAGE_URL = "https://www.simpleworks.in/services/small-business-consulting";
const TITLE = "Small Business Consultant in India | Simpleworks Consulting";
const DESCRIPTION =
  "Small business consultant for ₹2–20 crore businesses in India. Stuck on one problem? Find the real cause in half a day, online, with a former COO.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Simpleworks Consulting",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.simpleworks.in" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://www.simpleworks.in/services" },
    { "@type": "ListItem", position: 3, name: "Small Business Consulting", item: PAGE_URL },
  ],
};

// One source for the visible FAQ and the FAQPage JSON-LD.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Small business consulting",
  serviceType: "Business consulting",
  description: DESCRIPTION,
  url: PAGE_URL,
  provider: {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: "Simpleworks Consulting",
    url: "https://www.simpleworks.in",
  },
  areaServed: { "@type": "Country", name: "India" },
  offers: [
    {
      "@type": "Offer",
      name: "The Simple Diagnostic",
      description:
        "One problem you name: a three-hour working session online, a written brief and a one-hour walkthrough. The Diagnostic is paid after the introductory call, before we begin.",
      price: String(PRICES.diagnostic),
      priceCurrency: "INR",
      url: PAGE_URL,
    },
  ],
};

const SECTION = "reveal py-14 md:py-[72px] px-6 md:pr-[60px] md:pl-[132px] border-t-[0.5px] border-rule";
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

export default function SmallBusinessConsultingPage() {
  return (
    <ProblemProvider book={BOOK} askAgain={ASK_AGAIN} problems={PROBLEMS.length}>
      {[breadcrumbSchema, serviceSchema, faqSchema].map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* ── 1. BANNER ── */}
      <section id="hero" className="flex relative overflow-hidden">
        <div className="hidden lg:flex w-[72px] flex-shrink-0 relative">
          <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-red" />
        </div>
        <div className="flex-1 min-w-0 grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-x-14 gap-y-10 items-start min-[900px]:items-center px-6 pt-12 pb-10 md:px-12 lg:pt-[72px] lg:pb-12 lg:pl-14 lg:pr-[60px]">
          <div>
            <h1 className="block text-[14px] font-bold uppercase tracking-widest text-light leading-[1.6] mb-6 md:mb-8">
              {HERO.h1}
            </h1>
            <p className="block text-[40px] md:text-[56px] leading-[1.1] font-bold tracking-tight-1 text-ink mb-5 md:mb-[26px]">
              {HERO.heading.text} <span className="text-red">{HERO.heading.red}</span>
            </p>
            <p className="text-[17px] md:text-[19px] text-mid leading-[1.65] max-w-[560px] mb-5">{HERO.text}</p>
            <p className="text-[19px] md:text-[21px] font-bold leading-[1.5] text-ink max-w-[560px] mb-7">{HERO.fee}</p>
            <ProblemButton pageName={WA_PAGE} dataCta={HERO.dataCta} />
            <br />
            <a href={HERO.link.href} className={`${s.lk} ${m.heroLink}`}>
              {HERO.link.label} &darr;
            </a>
          </div>

          <ul className={s.trust}>
            <li className={m.fit}>{HERO.fitLabel}</li>
            {HERO.points.map((point) => (
              <li key={point}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z"
                    fill="currentColor"
                  />
                </svg>
                {point}
              </li>
            ))}
          </ul>

          <div className="min-w-0">
            <Image
              src="/images/small-business/small-business-hero.jpg"
              alt={HERO.imageAlt}
              width={1152}
              height={864}
              priority
              sizes="(min-width: 900px) 45vw, 100vw"
              className="mix-blend-multiply w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* ── 2. WHICH ONE KEEPS COMING BACK? ── */}
      <section id="signs" className={NEW_SECTION}>
        <Title eyebrow={SIGNS.eyebrow} heading={SIGNS.heading} />
        <p className={c.big}>{SIGNS.lead}</p>
        <ProblemPicker />
        <p className={s.for1}>
          {SIGNS.other.before}
          <a href={SIGNS.other.link.href} className={s.inline}>
            {SIGNS.other.link.label}
          </a>
          {SIGNS.other.after}
        </p>
      </section>

      {/* ── 3. THE FEE ── */}
      <section id="fee" className={`${NEW_SECTION} scroll-mt-12`}>
        <Title eyebrow={DEAL.eyebrow} heading={DEAL.heading} />
        <div className={b.deal}>
          <div className={b.cost}>
            <h3>{DEAL.payTitle}</h3>
            <p className={b.amount}>{DEAL.amount}</p>
            <ul className={`${c.ticks} ${b.points}`}>
              {DEAL.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ProblemButton pageName={WA_PAGE} dataCta={DEAL.dataCta} />
          </div>
          <div>
            <ol>
              {DEAL.steps.map((step) => (
                <li key={step.time}>
                  <b>{step.time}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className={`${c.promise} ${b.notYet}`}>
          {DEAL.notYet.text} <b>{DEAL.notYet.red}</b>
        </p>
        <p className={s.for1}>
          {DEAL.bangalore.text}
          <Link href={DEAL.bangalore.link.href} className={s.inline}>
            {DEAL.bangalore.link.label}
          </Link>
          .
        </p>
        <p className={c.also}>{DEAL.larger}</p>
      </section>

      {/* ── 4. THE WRITTEN BRIEF ── */}
      <section id="brief" className={NEW_SECTION}>
        <Title eyebrow={BRIEF.eyebrow} heading={BRIEF.heading} />
        <div className={b.brief}>
          <div className={b.paper}>
            <p className={b.sheetTitle}>{BRIEF.sheetTitle}</p>
            <dl>
              {BRIEF.rows.map((row) => (
                <div key={row.label} className={row.strong ? b.key : undefined}>
                  <dt>{row.label}</dt>
                  <dd>{row.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className={b.gets}>
            {BRIEF.points.map((point) => (
              <li key={point.bold}>
                <b>{point.bold}</b>
                {point.text}
                {point.link && (
                  <>
                    <Link href={point.link.href} className={s.inline}>
                      {point.link.label}
                    </Link>
                    .
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className={c.also}>
          <Link href={BRIEF.link.href} className={s.lk}>
            {BRIEF.link.label} &rarr;
          </Link>
        </p>
      </section>

      {/* ── 5. ONE CLIENT STORY ── The client stays unnamed everywhere. */}
      <section id="story" className={NEW_SECTION}>
        <Title eyebrow={STORY.eyebrow} heading={STORY.heading} />
        <article className={b.one}>
          <div className={b.top}>
            <div>
              <p className={s.sn}>{STORY.label}</p>
              <h3>{STORY.title}</h3>
              <p className={b.client}>{STORY.client}</p>
            </div>
            <Image src={STORY.image.src} alt={STORY.image.alt} width={600} height={300} sizes="300px" />
          </div>
          <dl className={`${m.three} ${b.columns}`}>
            {STORY.columns.map((col) => (
              <div key={col.label}>
                <dt>{col.label}</dt>
                <dd>{col.text}</dd>
              </div>
            ))}
            <div className={m.now}>
              <dt>{STORY.now.label}</dt>
              <dd>{STORY.now.text}</dd>
            </div>
          </dl>
          <blockquote className={s.cq}>
            <p>{STORY.quote}</p>
            <cite>{STORY.cite}</cite>
          </blockquote>
        </article>
        <p className={c.also}>
          <Link href={STORY.link.href} className={s.lk}>
            {STORY.link.label} &rarr;
          </Link>
        </p>
      </section>

      {/* ── 6. WHO YOU WILL WORK WITH ── */}
      <section id="premraj" className={NEW_SECTION}>
        <div className={m.strip}>
          <Image
            src="/images/landing/prem-menon-portrait.webp"
            alt={WHO.portraitAlt}
            width={1024}
            height={1024}
            sizes="220px"
          />
          <div>
            <Title eyebrow={WHO.eyebrow} heading={WHO.heading} />
            <p className={`${c.big} ${m.wide}`}>{WHO.text}</p>
            <p className={s.fine}>
              {WHO.small}
              <Link href={WHO.link.href} className={s.inline}>
                {WHO.link.label}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── 7. QUESTIONS ── */}
      <section id="faq" className={SECTION}>
        <div className="mb-10">
          <p className="text-[11px] md:text-[13px] uppercase tracking-widest text-light leading-[1.6] mb-4 md:mb-5">
            {FAQ.eyebrow}
          </p>
          <h2 className="text-[28px] md:text-[36px] leading-[1.18] font-bold tracking-tight-1">
            {FAQ.heading.text} <span className="text-red">{FAQ.heading.red}</span>
          </h2>
        </div>
        <FaqList items={FAQ.items} />
        <Link href={FAQ.allLink.href} className="text-red hover:underline w-fit inline-block mt-8">
          {FAQ.allLink.label} &rarr;
        </Link>
      </section>

      {/* ── 8. HOW TO START ── */}
      <section id="book" className={`${NEW_SECTION} scroll-mt-12`}>
        <ProblemStart pageName={WA_PAGE} />
        <p className={s.for1}>
          {BELOW.coach.text}
          <Link href={BELOW.coach.link.href} className={s.inline}>
            {BELOW.coach.link.label}
          </Link>
          .
        </p>
        <p className={c.also}>
          {BELOW.also}
          <Link href={BELOW.post.href} className={s.inline}>
            {BELOW.post.label}
          </Link>
        </p>
      </section>

      {/* Phones only. */}
      <FloatingWhatsApp pageName={WA_PAGE} heroId="hero" hideWhileVisibleId="book" />
      <Reveal />
    </ProblemProvider>
  );
}
