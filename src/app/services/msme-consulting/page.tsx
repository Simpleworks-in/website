import Image from "next/image";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { ProblemProvider, ProblemStart } from "@/components/ProblemChoice";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { RedHeading } from "@/content/home";
import { ALSO, ASK_AGAIN, BOOK, FAQ, HERO, HOW, PROBLEMS, SIGNS, STORY, WHO } from "@/content/msme";
import { faqPageSchema, getFaqs, msmeFaqIds } from "@/lib/faqs";
import { SHARE_IMAGE } from "@/lib/share-image";
import { whatsappPageName } from "@/lib/whatsapp";
import s from "../../home.module.css";
import c from "../../msme-business-coach/coach.module.css";
import u from "../../startup-mentor-bengaluru/startup.module.css";
import m from "./msme.module.css";
import { ProblemPicker, Said } from "./ProblemPicker";

// /services/msme-consulting (handover, 24 Dec 2026): for an owner with one
// problem he wants fixed. The problem he taps in section 4 follows him down the
// page (components/ProblemChoice.tsx). Copy lives in content/msme.ts. No programme prices.

const WA_PAGE = whatsappPageName("/services/msme-consulting");
const PORTRAIT = "/images/landing/prem-menon-portrait.webp";

const TITLE = "MSME Strategy Consultant in India | Simpleworks Consulting";
const DESCRIPTION =
  "MSME strategy consultant for ₹10–200 crore businesses. Sales stopped growing, or every decision comes to you? Work with a former COO, not a slide deck.";
const URL = "https://www.simpleworks.in/services/msme-consulting";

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

// The visible FAQ and the FAQPage JSON-LD come from the same call.
const FAQS = getFaqs(msmeFaqIds);

const schemaMarkup = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.simpleworks.in" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://www.simpleworks.in/services",
      },
      { "@type": "ListItem", position: 3, name: "MSME Consulting", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "MSME Strategy Consulting",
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

export default function MsmeConsultingPage() {
  return (
    <ProblemProvider book={BOOK} askAgain={ASK_AGAIN} problems={PROBLEMS.length}>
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
            <p className="text-[17px] md:text-[19px] text-mid leading-[1.65] max-w-[560px] mb-6">{HERO.text}</p>
            <div className={m.hi}>
              <Image src={PORTRAIT} alt={HERO.hello.portraitAlt} width={72} height={72} />
              <p>
                <b>{HERO.hello.bold}</b> {HERO.hello.text}
              </p>
            </div>
            <WhatsAppButton pageName={WA_PAGE} dataCta={HERO.dataCta} />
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
              src="/images/msme-consulting-hero.jpg"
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

      {/* ── 2. WHICH ONE HURTS MOST? ── */}
      <section id="signs" className={NEW_SECTION}>
        <Title eyebrow={SIGNS.eyebrow} heading={SIGNS.heading} />
        <p className={c.big}>{SIGNS.lead}</p>
        <ProblemPicker pageName={WA_PAGE} />
        <p className={s.for1}>
          {SIGNS.smaller.text}
          <Link href={SIGNS.smaller.link.href} className={s.inline}>
            {SIGNS.smaller.link.label}
          </Link>
          .
        </p>
      </section>

      {/* ── 3. WHO I AM ── */}
      <section id="premraj" className={NEW_SECTION}>
        <div className={m.strip}>
          <Image src={PORTRAIT} alt={WHO.portraitAlt} width={1024} height={1024} sizes="220px" />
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

      {/* ── 4. TWO CLIENT STORIES ── Both clients stay unnamed everywhere. */}
      <section id="story" className={`${NEW_SECTION} scroll-mt-12`}>
        <Title eyebrow={STORY.eyebrow} heading={STORY.heading} />
        <div className={m.two}>
          {STORY.stories.map((story) => (
            <article key={story.label} className={s.step}>
              <p className={s.sn}>{story.label}</p>
              <h3>{story.title}</h3>
              <p className={s.tr}>{story.client}</p>
              <dl className={m.three}>
                <div>
                  <dt>{STORY.labels.before}</dt>
                  <dd>{story.before}</dd>
                </div>
                <div>
                  <dt>{STORY.labels.did}</dt>
                  <dd>{story.did}</dd>
                </div>
                <div className={m.now}>
                  <dt>{STORY.labels.now}</dt>
                  <dd>{story.now}</dd>
                </div>
              </dl>
              <p className={s.fine}>{story.note}</p>
            </article>
          ))}
        </div>
        <div className={m.nots}>
          <div>
            <h3>{STORY.not.title}</h3>
            <p>{STORY.not.text}</p>
          </div>
          <ul>
            {STORY.not.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <p className={c.also}>
          <Link href={STORY.link.href} className={s.lk}>
            {STORY.link.label} &rarr;
          </Link>
        </p>
      </section>

      {/* ── 5. HOW WE WORK TOGETHER ── */}
      <section id="how" className={NEW_SECTION}>
        <Title eyebrow={HOW.eyebrow} heading={HOW.heading} />
        <p className={c.big}>
          {HOW.lead.before}
          <Link href={HOW.lead.link.href} className={s.inline}>
            {HOW.lead.link.label}
          </Link>
          {HOW.lead.after}
        </p>
        <div className={m.duo}>
          {HOW.boxes.map((box) => (
            <article key={box.title} className={s.step}>
              <h3>{box.title}</h3>
              <div className={`${s.cols} ${m.areas}`}>
                {box.areas.map((area) => (
                  <div key={area.name}>
                    <h4>{area.name}</h4>
                    <p>{area.text}</p>
                    <p className={s.yg}>{HOW.saidLabel}</p>
                    <p className={m.said}>
                      {area.problems.map((index) => (
                        <Said key={index} index={index} />
                      ))}
                    </p>
                    {area.link && (
                      <Link href={area.link.href} className={s.colLink}>
                        {area.link.label} &rarr;
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className={c.also}>
          {HOW.over.text}
          <Link href={HOW.over.link.href} className={s.inline}>
            {HOW.over.link.label}
          </Link>
        </p>

        <h3 className={m.sub}>
          <span className={s.r}>{HOW.stepsHeading.red}</span> {HOW.stepsHeading.text}
        </h3>
        <div className={`${u.path} ${m.steps}`}>
          {HOW.steps.map((step) => (
            <article key={step.label} className={s.step}>
              <p className={s.sn}>{step.label}</p>
              <h3>{step.title}</h3>
              <p className={m.size}>
                {step.size}
                {step.sizeNote && <small> {step.sizeNote}</small>}
              </p>
              <p className={`${s.sl} ${m.text}`}>{step.text}</p>
              <div className={u.aim}>
                <p className={u.yg}>{step.endLabel}</p>
                <p className={u.get}>{step.end}</p>
              </div>
            </article>
          ))}
        </div>
        <p className={s.for1}>
          {HOW.below.map((line, i) => (
            <span key={line.link.href}>
              {i > 0 && <br />}
              {line.text}
              <Link href={line.link.href} className={s.inline}>
                {line.link.label}
              </Link>
              .
            </span>
          ))}
        </p>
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
        <ProblemStart pageName={WA_PAGE} />
        <p className={c.also}>
          {ALSO.before}
          <Link href={ALSO.first.href} className={s.inline}>
            {ALSO.first.label}
          </Link>
          ,{" "}
          <Link href={ALSO.second.href} className={s.inline}>
            {ALSO.second.label}
          </Link>{" "}
          and{" "}
          <Link href={ALSO.third.href} className={s.inline}>
            {ALSO.third.label}
          </Link>
        </p>
      </section>

      {/* Phones only. */}
      <FloatingWhatsApp pageName={WA_PAGE} heroId="hero" hideWhileVisibleId="book" />
      <Reveal />
    </ProblemProvider>
  );
}
