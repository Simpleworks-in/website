import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FACTS } from "../../../content/facts";
import { whatsappPageName } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import StoryBoxes from "@/components/StoryBoxes";
import { PRICES } from "@/lib/programmes";
import { coachFaqIds, getFaqs } from "@/lib/faqs";
import { SHARE_IMAGE } from "@/lib/share-image";
import type { RedHeading } from "@/content/home";
import { BESIDE, BLOG, BOOK, FAQ, HERO, ROADMAP, SIGNS, STORY, WAYS, WHO, YEAR } from "@/content/coach";
import s from "../home.module.css";
import c from "./coach.module.css";

// /msme-business-coach (handover, 23 Dec 2026): the owner's own questions in
// order. Is this for me, can I trust you, what will we do, how is this
// different, how long, how do I start. Fee amounts live on /programmes only.

const WA_PAGE = whatsappPageName("/msme-business-coach");

const TITLE = "MSME Business Coach in India | Simpleworks, Bangalore";
const DESCRIPTION =
  "MSME business coach in Bangalore and across India. One-to-one with MSME and SME owners to set direction, get growth moving and build a team that delivers.";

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

// One source for the visible FAQ and the FAQPage JSON-LD.
const FAQS = getFaqs(coachFaqIds);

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
      name: "The Simple Counsel",
      description:
        "In person in Bangalore. Two full days a month at your office, WhatsApp access and a quarterly review with the leadership team. Three-month minimum. Paid at the end of each month.",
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

const PAD = "px-6 md:pr-[60px] md:pl-[132px]";
const SECTION = `py-14 md:py-[72px] ${PAD} border-t-[0.5px] border-rule`;
const NEW_SECTION = `${SECTION} ${s.sec}`;

function Title({ eyebrow, heading, breakLine }: { eyebrow: string; heading: RedHeading; breakLine?: boolean }) {
  return (
    <>
      <p className={s.eb}>{eyebrow}</p>
      <h2 className={s.h}>
        {heading.text} {breakLine && <br />}
        <span className={s.r}>{heading.red}</span>
      </h2>
    </>
  );
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export default function MsmeBusinessCoachPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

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
              {HERO.lines.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
              <span className="block text-red">{HERO.red}</span>
            </p>
            <p className="text-[17px] md:text-[19px] text-mid leading-[1.65] max-w-[560px] mb-7 md:mb-9">{HERO.text}</p>
            <p className="text-[19px] md:text-[22px] font-bold text-ink leading-[1.4] mb-7">{HERO.bold}</p>
            <WhatsAppButton pageName={WA_PAGE} dataCta="hero" />
            <p className="text-[15px] text-light leading-[1.6] mt-4">{HERO.under}</p>
          </div>

          <ul className={s.trust}>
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
              src="/images/msme-business-coach/hero-founder-factory-floor.webp"
              alt={HERO.imageAlt}
              width={944}
              height={1136}
              priority
              sizes="(min-width: 900px) 45vw, 100vw"
              className="mix-blend-multiply w-full h-auto block aspect-[944/910] object-cover object-[50%_44%]"
            />
          </div>
        </div>
      </section>

      {/* ── 2. WHY YOU ARE HERE ── */}
      <section id="signs" className={NEW_SECTION}>
        <Title eyebrow={SIGNS.eyebrow} heading={SIGNS.heading} />
        <p className={c.big}>{SIGNS.lead}</p>
        <div className={s.probs}>
          {SIGNS.boxes.map((box) => (
            <article key={box.label} className={s.prob}>
              <div>
                <h3>&ldquo;{box.quote}&rdquo;</h3>
                <p className={c.scene}>{box.text}</p>
              </div>
              <p className={s.eb}>{box.label}</p>
            </article>
          ))}
        </div>
        <div className={c.callout}>
          <div>
            <p className={c.q}>{SIGNS.callout.large}</p>
            <p className={c.pl}>{SIGNS.callout.text}</p>
          </div>
          <WhatsAppButton pageName={WA_PAGE} dataCta="recognise" />
        </div>
        <p className={s.for1}>
          {SIGNS.work.before}
          <b>{SIGNS.work.revenue}</b> and <b>{SIGNS.work.team}</b>
          {SIGNS.work.after}
          <Link href={SIGNS.work.link.href} className={s.inline}>
            {SIGNS.work.link.label}
          </Link>
          .
        </p>
      </section>

      {/* ── 3. WHO I AM ── */}
      <section id="premraj" className={NEW_SECTION}>
        <Title eyebrow={WHO.eyebrow} heading={WHO.heading} breakLine />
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
            <WhatsAppButton pageName={WA_PAGE} dataCta="bio" />
          </div>
          <div>
            <dl className={c.facts}>
              {WHO.rows.map((row) => (
                <div key={row.figure}>
                  <dt>{row.figure}</dt>
                  <dd>
                    <b>{row.title}</b>
                    {row.text}
                  </dd>
                </div>
              ))}
            </dl>
            <p className={c.vow}>
              {WHO.vow}
              <b>{WHO.vowBold}</b>
            </p>
            <p className={s.fine}>{WHO.credentials}</p>
            <p className={c.links}>
              {WHO.links.map((link) => (
                <Link key={link.href} href={link.href} className={s.lk}>
                  {link.label} &rarr;
                </Link>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* ── 4. FOUNDERS I HAVE WORKED WITH ── */}
      <section id="story" className={`${NEW_SECTION} ${c.stories}`}>
        <Title eyebrow={STORY.eyebrow} heading={STORY.heading} />
        <StoryBoxes stories={STORY.stories} />
        <p className={s.fine}>{STORY.shorter}</p>
        <div className={s.foot}>
          <Link href={STORY.link.href} className={s.lk}>
            {STORY.link.label} &rarr;
          </Link>
          <p className={s.nda}>{STORY.trust}</p>
        </div>
      </section>

      {/* ── 5. THE ROADMAP ── */}
      <section id="how" className={NEW_SECTION}>
        <Title eyebrow={ROADMAP.eyebrow} heading={ROADMAP.heading} />
        <p className={c.big}>{ROADMAP.lead}</p>
        <article className={s.step}>
          <h3>
            {ROADMAP.titleBefore}
            <Link href={ROADMAP.titleLink.href} className={`${s.lk} ${c.titleLink}`}>
              {ROADMAP.titleLink.label}
            </Link>
          </h3>
          <div className={`${s.cols} ${s.c4} ${c.road}`}>
            {ROADMAP.columns.map((col) => (
              <div key={col.heading}>
                <h4>{col.heading}</h4>
                <p className={c.question}>{col.question}</p>
                <p className={s.yg}>{ROADMAP.workOut}</p>
                <p>{col.work}</p>
                <p className={s.yg}>{ROADMAP.said}</p>
                <p className={c.said}>{col.said}</p>
                <p className={c.gap} />
                <Link href={col.link.href} className={s.colLink}>
                  {col.link.label} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* ── 6. BEEN TO A GROUP PROGRAMME? ── */}
      <section id="beside" className={NEW_SECTION}>
        <Title eyebrow={BESIDE.eyebrow} heading={BESIDE.heading} breakLine />
        <table className={c.cmp}>
          <thead>
            <tr>
              <td />
              {BESIDE.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BESIDE.rows.map(([label, classroom, withMe]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td data-l={BESIDE.classroom}>{classroom}</td>
                <td data-l={BESIDE.withMe}>{withMe}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ── 7. THE YEAR ── */}
      <section id="year" className={NEW_SECTION}>
        <Title eyebrow={YEAR.eyebrow} heading={YEAR.heading} />
        <p className={c.big}>{YEAR.lead}</p>
        {/* Column letters, row numbers and sheet tabs are decoration. */}
        <div className={`${s.sheet} ${c.wrap} ${c.year}`}>
          <table>
            <thead>
              <tr className={`${s.ltr} ${c.ltr}`} aria-hidden="true">
                <td />
                {["A", "B", "C", "D"].map((letter, i) => (
                  <td key={letter} className={c[`y${i}`]}>
                    {letter}
                  </td>
                ))}
              </tr>
              <tr className={c.ttl}>
                <td className={`${s.rn} ${c.rn}`} aria-hidden="true">1</td>
                <td className={`${s.tt} ${c.tt}`} colSpan={4}>{YEAR.title}</td>
              </tr>
              <tr className={`${s.hd} ${c.hd}`}>
                <td className={`${s.rn} ${c.rn}`} aria-hidden="true">2</td>
                {YEAR.headers.map((header, i) => (
                  <th key={header} scope="col" className={c[`y${i}`]}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {YEAR.rows.map((row, i) => (
                <tr key={row.when}>
                  <td className={`${s.rn} ${c.rn}`} aria-hidden="true">{i + 3}</td>
                  <td className={c.y0}>{row.when}</td>
                  <td className={c.y1}>
                    <b>{row.lead}</b>
                    {row.question}
                  </td>
                  <td className={c.y2}>{row.work}</td>
                  <td className={c.y3}>{row.aim}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={s.tabs} aria-hidden="true">
            {YEAR.tabs.map((tab, i) => (
              <span key={tab} className={i === 0 ? s.cur : undefined}>
                {tab}
              </span>
            ))}
          </div>
        </div>
        <p className={s.fine}>{YEAR.note}</p>
        <p className={c.promise}>
          {YEAR.large} <b>{YEAR.largeRed}</b>
        </p>
      </section>

      {/* ── 8. HOW WE MEET ── */}
      <section id="ways" className={NEW_SECTION}>
        <Title eyebrow={WAYS.eyebrow} heading={WAYS.heading} />
        <div className={c.progs}>
          {WAYS.programmes.map((p) => (
            <article key={p.name} className={s.step}>
              <p className={s.sn}>{p.where}</p>
              <h3>{p.name}</h3>
              <p className={s.sl}>{p.text}</p>
              <div className={c.when}>
                <b>{p.large}</b>
                <span>{p.under}</span>
              </div>
              <ul className={c.ticks}>
                {p.ticks.map((tick) => (
                  <li key={tick}>{tick}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={c.callout}>
          <div>
            <p className={`${s.sn} ${c.small}`}>{WAYS.promise.small}</p>
            <p className={c.q}>
              {WAYS.promise.large.text} <span className={s.r}>{WAYS.promise.large.red}</span>
            </p>
            <p className={c.pl}>{WAYS.promise.text}</p>
          </div>
        </div>
        <p className={s.for1}>
          {WAYS.fee}
          <Link href={WAYS.pricing.href} className={s.inline}>
            {WAYS.pricing.label}
          </Link>
          .
        </p>
      </section>

      {/* ── 9. QUESTIONS ── */}
      <section id="faq" className={SECTION}>
        <div className="mb-10">
          <p className="text-[11px] md:text-[13px] uppercase tracking-widest text-light leading-[1.6] mb-4 md:mb-5">
            {FAQ.eyebrow}
          </p>
          <h2 className="text-[28px] md:text-[36px] leading-[1.18] font-bold tracking-tight-1">
            {FAQ.heading.text} <span className="text-red">{FAQ.heading.red}</span>
          </h2>
        </div>
        <div className="max-w-[900px] border-b-[0.5px] border-rule">
          {FAQS.map((item, i) => (
            <details key={item.id} open={i === 0} className="faq-item border-t-[0.5px] border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] [&::-webkit-details-marker]:hidden">
                <h3 className="text-[18px] md:text-[20px] font-bold leading-[1.4] text-ink">{item.q}</h3>
                <span aria-hidden="true" className="faq-pm flex-shrink-0 text-[26px] leading-none text-red transition-transform duration-200">
                  +
                </span>
              </summary>
              <div
                className="text-[16px] md:text-[17px] leading-[1.78] text-mid pb-[26px] max-w-[760px] [&_a]:text-red [&_a]:underline hover:[&_a]:no-underline"
                dangerouslySetInnerHTML={{ __html: item.aHtml ?? `<p>${escapeHtml(item.a)}</p>` }}
              />
            </details>
          ))}
        </div>
        <Link href={FAQ.allLink.href} className="text-red hover:underline w-fit inline-block mt-8">
          {FAQ.allLink.label} &rarr;
        </Link>
      </section>

      {/* ── 10. HOW TO START ── */}
      <section id="book" className={NEW_SECTION}>
        <Title eyebrow={BOOK.eyebrow} heading={BOOK.heading} />
        <div className={c.endg}>
          <div className={`${s.cbox} ${s.wbox}`}>
            <h3>{BOOK.title}</h3>
            <p>{BOOK.text}</p>
            <WhatsAppButton pageName={WA_PAGE} dataCta="final-cta" message={BOOK.message} large />
            <dl className={s.ways}>
              <div>
                <dt>{BOOK.calendar.term}</dt>
                <dd>
                  <a href={BOOK.calendar.href} data-cta="contact-calendar" target="_blank" rel="noopener noreferrer">
                    {BOOK.calendar.label} &rarr;
                  </a>
                </dd>
              </div>
              <div>
                <dt>{BOOK.callTerm}</dt>
                <dd>
                  <a href={`tel:${FACTS.phone.replace(/\s/g, "")}`}>{FACTS.phone}</a>
                </dd>
              </div>
              <div>
                <dt>{BOOK.emailTerm}</dt>
                <dd>
                  <a href={`mailto:${FACTS.email}`} data-cta="contact-email">
                    {FACTS.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className={s.cbox}>
            <h3>{BOOK.nextTitle}</h3>
            <ol className={c.next}>
              {BOOK.next.map((step) => (
                <li key={step.title}>
                  <b>{step.title}</b>
                  {step.text}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 11. FROM THE BLOG ── */}
      <section id="read" className={NEW_SECTION}>
        <Title eyebrow={BLOG.eyebrow} heading={BLOG.heading} />
        <div className={s.posts}>
          {BLOG.cards.map((card) => (
            <Link key={card.href} href={card.href} target="_blank" rel="noopener" className={s.post}>
              <span className={s.pq}>{card.line}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <span className={s.pd}>
                <b>Read &rarr;</b>
              </span>
            </Link>
          ))}
        </div>
        <p className={c.also}>
          {BLOG.also.before}
          <Link href={BLOG.also.first.href} className={s.inline}>
            {BLOG.also.first.label}
          </Link>{" "}
          and{" "}
          <Link href={BLOG.also.second.href} className={s.inline}>
            {BLOG.also.second.label}
          </Link>
          .{" "}
          <Link href={BLOG.all.href} className={s.lk}>
            {BLOG.all.label} &rarr;
          </Link>
        </p>
      </section>

      {/* Phones only. */}
      <FloatingWhatsApp pageName={WA_PAGE} heroId="hero" hideWhileVisibleId="book" />
    </>
  );
}
