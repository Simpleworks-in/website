import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import HowToStart from "@/components/HowToStart";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { RedHeading } from "@/content/home";
import { BELOW, BOOK, FAQ, HERO, LADDER, SIGNS, STORY, WHO } from "@/content/family-business";
import { SHARE_IMAGE } from "@/lib/share-image";
import { ORG_ID } from "@/lib/site-schema";
import { whatsappPageName } from "@/lib/whatsapp";
import s from "../../home.module.css";
import c from "../../msme-business-coach/coach.module.css";
import f from "./family.module.css";

// /services/family-business-consulting (handover, 24 Dec 2026): for a father
// whose son or daughter is joining the business. Short, larger text, no prices.
// Copy lives in content/family-business.ts. Keep the id twin-ladder: a blog
// post links to it.

const WA_PAGE = whatsappPageName("/services/family-business-consulting");

const PAGE_URL = "https://www.simpleworks.in/services/family-business-consulting";
const TITLE = "Family Business Consultant in India | Simpleworks Consulting";
const DESCRIPTION =
  "Family business consultant in Bangalore and India. Bring your son or daughter, the second generation, into the business with a clear role and succession plan.";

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
    { "@type": "ListItem", position: 3, name: "Family Business Succession Planning", item: PAGE_URL },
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

// No offers: this page shows no prices.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Family business succession planning",
  serviceType: "Family business consulting",
  url: PAGE_URL,
  provider: {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: "Simpleworks Consulting",
    url: "https://www.simpleworks.in",
  },
  areaServed: [
    { "@type": "City", name: "Bengaluru" },
    { "@type": "Country", name: "India" },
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

export default function FamilyBusinessConsultingPage() {
  const { child, you, team } = LADDER.columns;
  return (
    <div className={f.fam}>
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
            <p
              className={`${f.headline} block text-[40px] md:text-[56px] leading-[1.1] font-bold tracking-tight-1 text-ink mb-5 md:mb-[26px]`}
            >
              {HERO.heading.text} <span className="text-red">{HERO.heading.red}</span>
            </p>
            <p className="text-[19px] md:text-[21px] text-mid leading-[1.6] max-w-[560px] mb-7 md:mb-9">{HERO.text}</p>
            <WhatsAppButton pageName={WA_PAGE} dataCta={HERO.dataCta} />
            <p className="text-[16px] text-light leading-[1.6] mt-4">{HERO.under}</p>
          </div>
          <div className="min-w-0">
            <Image
              src="/images/family-business/family-business-hero.jpg"
              alt={HERO.imageAlt}
              width={1030}
              height={764}
              priority
              sizes="(min-width: 900px) 45vw, 100vw"
              className="mix-blend-multiply w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* ── 2. DOES THIS SOUND LIKE YOU? ── */}
      <section id="signs" className={NEW_SECTION}>
        <Title eyebrow={SIGNS.eyebrow} heading={SIGNS.heading} />
        <div className={`${s.probs} ${f.quotes}`}>
          {SIGNS.quotes.map((quote) => (
            <article key={quote} className={s.prob}>
              <h3>&ldquo;{quote}&rdquo;</h3>
            </article>
          ))}
        </div>
      </section>

      {/* ── 3. THE TWIN LADDER ── each rung is a block below 900px. */}
      <section id="twin-ladder" className={`${NEW_SECTION} scroll-mt-12`}>
        <Title eyebrow={LADDER.eyebrow} heading={LADDER.heading} />
        <p className={f.lead2}>{LADDER.lead}</p>
        <table className={f.lad}>
          <thead>
            <tr>
              <th scope="col">{LADDER.rung}</th>
              {[child, you, team].map((col) => (
                <th key={col.label} scope="col" className={col === you ? f.you : undefined}>
                  {col.label}
                  {col.arrow && <span aria-hidden="true"> {col.arrow}</span>}
                  <i>{col.small}</i>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LADDER.rows.map((row, i) => (
              <tr key={row.name}>
                <th scope="row">
                  <i>
                    {LADDER.rung} {i + 1}
                  </i>
                  {row.name}
                </th>
                <td data-l={`${child.label} ${child.arrow}`}>{row.child}</td>
                <td data-l={`${you.label} ${you.arrow}`} className={f.you}>
                  {row.you}
                </td>
                <td data-l={team.label}>{row.team}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {LADDER.after.map((line) => (
          <p key={line.text} className={f.rule1}>
            {line.text} <b>{line.bold}</b>
          </p>
        ))}
      </section>

      {/* ── 4. A FAMILY I WORKED WITH ── */}
      <section id="story" className={NEW_SECTION}>
        <Title eyebrow={STORY.eyebrow} heading={STORY.heading} />
        <article className={`${s.step} ${s.cs}`}>
          <p className={s.tr}>{STORY.caption}</p>
          <div className={`${s.cg} ${f.story}`}>
            {STORY.columns.map((col) => (
              <div key={col.label}>
                <h4>{col.label}</h4>
                <p>{col.text}</p>
              </div>
            ))}
            <div className={s.now}>
              <h4>{STORY.nowLabel}</h4>
              <ul>
                {STORY.now.map((point) => (
                  <li key={point.strong}>
                    <b>{point.strong}</b>
                    {point.rest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className={`${s.fine} ${f.note}`}>{STORY.note}</p>
        </article>
      </section>

      {/* ── 5. WHO I AM ── */}
      <section id="premraj" className={NEW_SECTION}>
        <Title eyebrow={WHO.eyebrow} heading={WHO.heading} />
        <div className={c.me}>
          <div className={c.pic}>
            <Image
              src="/images/landing/prem-menon-portrait.webp"
              alt={WHO.portraitAlt}
              width={1024}
              height={1024}
              sizes="(min-width: 420px) 380px, 100vw"
            />
            <p className={c.nm}>{WHO.name}</p>
            <p className={c.rl}>{WHO.role}</p>
          </div>
          <div>
            <dl className={`${c.facts} ${f.rows}`}>
              {WHO.rows.map((row) => (
                <div key={row.figure}>
                  <dt>{row.figure}</dt>
                  <dd>
                    <b>{row.line}</b>
                  </dd>
                </div>
              ))}
            </dl>
            <p className={c.links}>
              <Link href={WHO.link.href} className={s.lk}>
                {WHO.link.label} &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── 6. QUESTIONS ── */}
      <section id="faq" className={SECTION}>
        <div className="mb-10">
          <p className="text-[11px] md:text-[13px] uppercase tracking-widest text-light leading-[1.6] mb-4 md:mb-5">
            {FAQ.eyebrow}
          </p>
          <h2 className="text-[28px] md:text-[36px] leading-[1.18] font-bold tracking-tight-1">
            {FAQ.heading.text} <span className="text-red">{FAQ.heading.red}</span>
          </h2>
        </div>
        <FaqList items={FAQ.items} large />
        <Link href={FAQ.allLink.href} className="text-red hover:underline w-fit inline-block mt-8">
          {FAQ.allLink.label} &rarr;
        </Link>
      </section>

      {/* ── 7. HOW TO START ── */}
      <section id="book" className={NEW_SECTION}>
        <HowToStart copy={BOOK} pageName={WA_PAGE} />
        <p className={`${c.also} ${f.below}`}>
          {BELOW.fit}
          <Link href={BELOW.startup.href} className={s.inline}>
            {BELOW.startup.label}
          </Link>
          .
          <br />
          {BELOW.also}
          {BELOW.posts.map((post) => (
            <Fragment key={post.href}>
              <Link href={post.href} className={s.inline}>
                {post.label}
              </Link>
              {post.after}
            </Fragment>
          ))}
        </p>
      </section>

      {/* Phones only. */}
      <FloatingWhatsApp pageName={WA_PAGE} heroId="hero" hideWhileVisibleId="book" />
      <Reveal />
    </div>
  );
}
