import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import FaqList from "@/components/FaqList";
import HowToStart from "@/components/HowToStart";
import type { RedHeading } from "@/content/home";
import { ALSO, BOOK, FAQ, HERO, HOW, SIGNS, STORY, WHO } from "@/content/startup";
import { faqPageSchema, getFaqs, startupFaqIds } from "@/lib/faqs";
import { whatsappPageName } from "@/lib/whatsapp";
import { SHARE_IMAGE } from "@/lib/share-image";
import s from "../home.module.css";
import c from "../msme-business-coach/coach.module.css";
import u from "./startup.module.css";

// /startup-mentor-bengaluru (handover, 24 Dec 2026): for the son or daughter of
// a business owner starting something new with the family's support. Copy lives
// in content/startup.ts. The only fee on the page is in the last question.

const WA_PAGE = whatsappPageName("/startup-mentor-bengaluru");

const TITLE = "Startup Mentor in Bangalore & India | Simpleworks Consulting";
const DESCRIPTION =
  "Startup mentor in Bengaluru for sons and daughters of business owners starting something new. Test the idea, then build it. In person or online across India.";
const URL = "https://www.simpleworks.in/startup-mentor-bengaluru";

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

// One source for the visible FAQ and the FAQPage JSON-LD.
const FAQS = getFaqs(startupFaqIds);

const schemaMarkup = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.simpleworks.in" },
      { "@type": "ListItem", position: 2, name: "Startup Mentor", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Startup Mentoring and Advisory",
    provider: { "@id": "https://www.simpleworks.in/#organization" },
    areaServed: { "@type": "Country", name: "India" },
    description: DESCRIPTION,
    url: URL,
  },
  faqPageSchema(FAQS),
];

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

export default function StartupMentorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }} />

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
            <p className="text-[17px] md:text-[19px] text-mid leading-[1.65] max-w-[560px] mb-7 md:mb-9">{HERO.text}</p>
            <WhatsAppButton pageName={WA_PAGE} dataCta={HERO.dataCta} />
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
              src="/images/startup-hero-father-son.jpg"
              alt={HERO.imageAlt}
              width={1200}
              height={841}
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
        <div className={`${s.probs} ${u.four}`}>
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
        <p className={s.for1}>
          {SIGNS.fit.before}
          <b>{SIGNS.fit.bold}</b>
          {SIGNS.fit.after}
          <Link href={SIGNS.fit.link.href} className={s.inline}>
            {SIGNS.fit.link.label}
          </Link>
          .
        </p>
      </section>

      {/* ── 3. HOW I HELP ── */}
      <section id="how" className={NEW_SECTION}>
        <Title eyebrow={HOW.eyebrow} heading={HOW.heading} />
        <div className={u.path}>
          {HOW.steps.map((step) => (
            <article key={step.label} className={s.step}>
              <p className={s.sn}>{step.label}</p>
              <h3>{step.title}</h3>
              <p className={s.sl}>{step.text}</p>
              <div className={u.aim}>
                <p className={u.yg}>{HOW.aimLabel}</p>
                <p className={u.get}>{step.aim}</p>
              </div>
            </article>
          ))}
        </div>
        <p className={u.father}>
          <b>{HOW.father.bold}</b> {HOW.father.text}
        </p>
      </section>

      {/* ── 4. A FOUNDER I WORKED WITH ── The client stays unnamed everywhere. */}
      <section id="story" className={NEW_SECTION}>
        <Title eyebrow={STORY.eyebrow} heading={STORY.heading} />
        <article className={`${s.step} ${s.cs}`}>
          <p className={s.tr}>{STORY.caption}</p>
          <div className={s.cg}>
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
          <p className={s.fine}>{STORY.note}</p>
        </article>
        <p className={c.big}>{STORY.below}</p>
        <div className={s.foot}>
          <Link href={STORY.link.href} className={s.lk}>
            {STORY.link.label} &rarr;
          </Link>
        </div>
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
        <FaqList items={FAQS} />
        <Link href={FAQ.allLink.href} className="text-red hover:underline w-fit inline-block mt-8">
          {FAQ.allLink.label} &rarr;
        </Link>
      </section>

      {/* ── 7. HOW TO START ── */}
      <section id="book" className={NEW_SECTION}>
        <HowToStart copy={BOOK} pageName={WA_PAGE} />
        <p className={c.also}>
          {ALSO.before}
          <Link href={ALSO.first.href} className={s.inline}>
            {ALSO.first.label}
          </Link>{" "}
          and{" "}
          <Link href={ALSO.second.href} className={s.inline}>
            {ALSO.second.label}
          </Link>
          .
        </p>
      </section>

      <Reveal />
    </>
  );
}
