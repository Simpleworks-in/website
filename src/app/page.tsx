import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { faqPageSchema, getFaqs, homeFaqIds } from "@/lib/faqs";
import { whatsappPageName } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";
import { FACTS } from "../../content/facts";
import {
  CONTACT,
  FAQ_SECTION,
  HERO,
  HOME_BLOG,
  HOME_HELP,
  HOME_STORIES,
  SOLVE,
  START,
  WHY,
  type RedHeading,
} from "@/content/home";
import { SHARE_IMAGE } from "@/lib/share-image";
import styles from "./home.module.css";

const WA_PAGE = whatsappPageName("/");

const DESCRIPTION =
  "Business growth consultant for SME, MSME and family business owners in Bangalore and across India. Growth stalled and everything depends on you? Let's talk.";

export const metadata = {
  title: {
    absolute: "Business Consultant in Bangalore & India | Simpleworks Consulting",
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.simpleworks.in",
  },
  openGraph: {
    images: [SHARE_IMAGE],
    title: "Business Consultant in Bangalore & India | Simpleworks Consulting",
    description: DESCRIPTION,
    url: "https://www.simpleworks.in",
    siteName: "Simpleworks Consulting",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE],
    card: "summary_large_image",
    title: "Business Consultant in Bangalore & India | Simpleworks Consulting",
    description: DESCRIPTION,
  },
};

// The visible FAQ and the FAQPage JSON-LD come from the same call.
const HOME_FAQS = getFaqs(homeFaqIds);
const faqSchema = faqPageSchema(HOME_FAQS);

// ── Shared styles ──
const PAD = "px-6 md:pr-[60px] md:pl-[132px]";
// One hairline between sections, on the incoming section only.
const SECTION = `reveal py-14 md:py-[72px] ${PAD} border-t-[0.5px] border-rule`;
const NEW_SECTION = `${SECTION} ${styles.sec}`;
// The live classes, used by "Who will help you" and Questions.
const LABEL = "text-[11px] md:text-[13px] uppercase tracking-widest text-light leading-[1.6]";
const EYEBROW = `${LABEL} mb-4 md:mb-5`;
const H2 = "text-[28px] md:text-[36px] leading-[1.18] font-bold tracking-tight-1";
const H3 = "text-[20px] md:text-[24px] font-bold leading-[1.3] text-ink";
const HEADER = "mb-10";
const BODY = "text-[16px] md:text-[17px] leading-[1.78] text-mid";
const HAIRLINE_ITEM = "border-t-[0.5px] border-rule pt-[22px] pb-[26px]";
const TEXT_LINK = "text-red hover:underline w-fit";

function SectionHeader({ eyebrow, heading }: { eyebrow: string; heading: RedHeading }) {
  return (
    <div className={HEADER}>
      <p className={EYEBROW}>{eyebrow}</p>
      <h2 className={H2}>
        {heading.text} <span className="text-red">{heading.red}</span>
      </h2>
    </div>
  );
}

// Eyebrow and H2 of the rebuilt sections.
function Title({ eyebrow, heading }: { eyebrow?: string; heading: RedHeading }) {
  return (
    <>
      {eyebrow && <p className={styles.eb}>{eyebrow}</p>}
      <h2 className={styles.h}>
        {heading.text} <span className={styles.r}>{heading.red}</span>
      </h2>
    </>
  );
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

async function getBlogCards() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const cards = await Promise.all(
    HOME_BLOG.cards.map(async (card) => {
      const post = await reader.collections.posts.read(card.slug);
      return post?.date ? { ...card, title: post.title, date: post.date } : null;
    }),
  );
  return cards.filter((card) => card !== null);
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export default async function HomePage() {
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "YOUR_FORM_ID";
  const formActionUrl = `https://formspree.io/f/${formspreeId}`;
  const blogCards = await getBlogCards();
  const { fix, time, review } = SOLVE;
  const { tracker } = review;
  const { automobile, chemical, labels } = HOME_STORIES;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── 1. HERO ── */}
      {/* Text left, image right from 900px; the image top lines up with the
          first line of the H1 and fills its column. One column below 900px. */}
      <section className="flex relative overflow-hidden">
        {/* Narrow brand column (desktop only) */}
        <div className="hidden lg:flex w-[72px] flex-shrink-0 relative">
          <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-red" />
        </div>

        <div className="flex-1 min-w-0 grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-x-14 gap-y-10 items-start min-[900px]:items-center px-6 pt-12 pb-10 md:px-12 lg:pt-[72px] lg:pb-12 lg:pl-14 lg:pr-[60px]">
          <div>
            <h1 className="mb-5 md:mb-[26px]">
              <span
                className="block text-[14px] font-bold uppercase tracking-widest text-light leading-[1.6] mb-6 md:mb-8 opacity-0 animate-fade-up"
                style={{ animationDuration: "0.6s", animationDelay: "0.1s" }}
              >
                {HERO.eyebrow}{" "}
              </span>
              <span
                className="block text-[40px] md:text-[56px] leading-[1.1] font-bold tracking-tight-1 text-ink opacity-0 animate-fade-up"
                style={{ animationDelay: "0.25s" }}
              >
                {HERO.heading.text} <span className="text-red">{HERO.heading.red}</span>
              </span>
            </h1>
            <p
              className="text-[16px] md:text-[18px] italic text-mid leading-[1.65] max-w-[560px] mb-7 md:mb-9 opacity-0 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              {HERO.subhead}
            </p>
            <div
              className="opacity-0 animate-fade-up"
              style={{ animationDelay: "0.55s" }}
            >
              <WhatsAppButton pageName={WA_PAGE} dataCta={HERO.cta.dataCta} />
              <p className={`${BODY} max-w-[560px] mt-7 mb-5`}>{HERO.body}</p>
            </div>
          </div>

          {/* Between text and image on phones; a full-width line on desktop. */}
          <ul className={styles.trust}>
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

          <div
            className="min-w-0 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.65s" }}
          >
            <Image
              src="/hero-illustration.png"
              alt={HERO.imageAlt}
              width={605}
              height={529}
              priority
              sizes="(min-width: 900px) 45vw, 100vw"
              className="mix-blend-multiply w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* ── 2. IS THIS YOU? ── */}
      <section id={HOME_HELP.id} className={NEW_SECTION}>
        <Title eyebrow={HOME_HELP.eyebrow} heading={HOME_HELP.heading} />
        <div className={styles.probs}>
          {HOME_HELP.problems.map((p) => (
            <article key={p.line} className={styles.prob}>
              <h3>&ldquo;{p.quote}&rdquo;</h3>
              <p className={styles.eb}>{p.line}</p>
            </article>
          ))}
          <article className={styles.say}>
            <p className={styles.yes}>{HOME_HELP.say.small}</p>
            <p className={styles.q}>
              {HOME_HELP.say.large.text} <span className={styles.r}>{HOME_HELP.say.large.red}</span>
            </p>
            <p className={styles.pl}>{HOME_HELP.say.text}</p>
            <WhatsAppButton pageName={WA_PAGE} dataCta={HOME_HELP.say.dataCta} />
          </article>
        </div>
        <p className={styles.for1}>
          {HOME_HELP.work.before}
          <b>{HOME_HELP.work.revenue}</b>, <b>{HOME_HELP.work.team}</b>
          {HOME_HELP.work.after}
          {HOME_HELP.work.links.map((link, i) => (
            <span key={link.href}>
              {i > 0 && " and "}
              <Link href={link.href} className={styles.inline}>
                {link.label}
              </Link>
            </span>
          ))}
          .
        </p>
      </section>

      {/* ── 3. HOW I SOLVE IT ── */}
      <section id={SOLVE.id} className={NEW_SECTION}>
        <Title eyebrow={SOLVE.eyebrow} heading={SOLVE.heading} />
        <p className={styles.lead}>{SOLVE.lead}</p>

        <article className={styles.step}>
          <p className={styles.sn}>{fix.label}</p>
          <h3>{fix.title}</h3>
          <p className={styles.sl}>
            {fix.textBefore}
            <Link href={fix.link.href} className={styles.inline}>
              {fix.link.label}
            </Link>
            {fix.textAfter}
          </p>
          <div className={`${styles.cols} ${styles.c4}`}>
            {fix.columns.map((col) => (
              <div key={col.heading}>
                <h4>{col.heading}</h4>
                <p className={styles.ask}>{col.ask}</p>
                <p className={styles.yg}>{fix.youGet}</p>
                <p className={styles.yo}>{col.get}</p>
                <Link href={col.link.href} className={styles.colLink}>
                  {col.link.label} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </article>

        <article className={styles.step}>
          <p className={styles.sn}>{time.label}</p>
          <h3>{time.title}</h3>
          <p className={styles.sl}>{time.text}</p>
          <div className={`${styles.cols} ${styles.c3}`}>
            {time.columns.map((col) => (
              <div key={col.heading}>
                <h4>{col.heading}</h4>
                <p>{col.text}</p>
              </div>
            ))}
          </div>
        </article>

        <article id={review.id} className={styles.step}>
          <p className={styles.sn}>{review.label}</p>
          <h3>{review.title}</h3>
          <p className={styles.sl}>{review.text}</p>
          {/* Drawn like a spreadsheet; column letters, row numbers and sheet tabs are decoration. */}
          <div className={styles.sheet}>
            <table>
              <thead>
                <tr className={styles.ltr} aria-hidden="true">
                  <td />
                  {["A", "B", "C", "D", "E", "F"].map((letter, i) => (
                    <td key={letter} className={styles[`c${i}`]}>
                      {letter}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className={styles.rn} aria-hidden="true">1</td>
                  <td className={styles.tt} colSpan={4}>{tracker.title}</td>
                  <td className={styles.c4} />
                  <td className={styles.c5} />
                </tr>
                <tr className={styles.hd}>
                  <td className={styles.rn} aria-hidden="true">2</td>
                  {tracker.headers.map((header, i) => (
                    <th key={header} scope="col" className={styles[`c${i}`]}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tracker.rows.map((row, i) => (
                  <tr key={row.priority}>
                    <td className={styles.rn} aria-hidden="true">{i + 3}</td>
                    <td className={styles.c0}>{row.priority}</td>
                    <td className={styles.c1}>{row.owner}</td>
                    <td className={styles.c2}>{row.due}</td>
                    <td className={`${styles.c3} ${styles[row.status]}`}>{tracker.statuses[row.status]}</td>
                    <td className={styles.c4}>
                      <span className={styles.pb} style={{ "--p": `${row.progress}%` } as CSSProperties}>
                        {row.progress}%
                      </span>
                    </td>
                    <td className={styles.c5}>{row.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={styles.tabs} aria-hidden="true">
              {tracker.tabs.map((tab) => (
                <span key={tab} className={tab === tracker.currentTab ? styles.cur : undefined}>
                  {tab}
                </span>
              ))}
            </div>
          </div>
          <p className={styles.fine}>{review.note}</p>
        </article>
      </section>

      {/* ── 4. DOES IT WORK? ── Clients stay unnamed everywhere. */}
      <section id={HOME_STORIES.id} className={NEW_SECTION}>
        <Title eyebrow={HOME_STORIES.eyebrow} heading={HOME_STORIES.heading} />
        {[
          {
            story: automobile,
            image: { src: "/images/stories/automobile-components-manufacturer/image.webp", alt: "Watercolour illustration of a red car", width: 475, height: 360 },
            now: (
              <ul>
                {automobile.now.map((point) => (
                  <li key={point.strong}>
                    <b>{point.strong}</b>
                    {point.rest}
                  </li>
                ))}
              </ul>
            ),
          },
          {
            story: chemical,
            image: { src: "/images/stories/bulk-chemical-manufacturer.webp", alt: "Watercolour illustration of chemical storage tanks and drums", width: 1200, height: 670 },
            now: (
              <>
                <dl>
                  {chemical.now.map((figure) => (
                    <div key={figure.label}>
                      <dd>
                        {figure.from} <span>to</span> <b>{figure.to}</b>
                      </dd>
                      <dt>{figure.label}</dt>
                    </div>
                  ))}
                </dl>
                <p className={styles.nh}>{chemical.nowNote}</p>
              </>
            ),
          },
        ].map(({ story, image, now }) => (
          <article key={story.title} className={`${styles.step} ${styles.cs}`}>
            <div className={styles.ct}>
              <Image {...image} alt={image.alt} sizes="120px" />
              <div>
                <p className={styles.tr}>{story.caption}</p>
                <h3>{story.title}</h3>
              </div>
            </div>
            <div className={styles.cg}>
              <div>
                <h4>{labels.problem}</h4>
                <p>{story.problem}</p>
              </div>
              <div>
                <h4>{labels.did}</h4>
                <p>{story.did}</p>
              </div>
              <div className={styles.now}>
                <h4>{labels.now}</h4>
                {now}
              </div>
            </div>
            <blockquote className={styles.cq}>
              <p>{story.quote}</p>
              <cite>{story.cite}</cite>
            </blockquote>
            <p className={styles.fine}>{story.note}</p>
          </article>
        ))}
        <div className={styles.foot}>
          <Link href={HOME_STORIES.link.href} className={styles.lk}>
            {HOME_STORIES.link.label} &rarr;
          </Link>
          <p className={styles.nda}>{HOME_STORIES.trust}</p>
        </div>
      </section>

      {/* ── 5. WHO WILL HELP YOU ── */}
      <section id={WHY.id} className={SECTION}>
        <SectionHeader eyebrow={WHY.eyebrow} heading={WHY.heading} />
        {/* Desktop: portrait with the CTA under it on the left, text on the
            right. Mobile: portrait, text, then the CTA last. */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,300px)_1fr] xl:grid-cols-[minmax(0,360px)_1fr] lg:grid-rows-[auto_1fr] gap-x-14 gap-y-8 items-start">
          <Image
            src="/premraj-menon-msme-growth-consultant.webp"
            alt={WHY.portraitAlt}
            width={1024}
            height={1024}
            sizes="(min-width: 468px) 420px, 100vw"
            className="mix-blend-multiply w-full max-w-[420px] h-auto aspect-square"
          />
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <h3 className={`${H3} mb-4`}>{WHY.h3}</h3>
            <dl>
              {WHY.proof.map((row) => (
                <div
                  key={row.figure}
                  className={`${HAIRLINE_ITEM} grid grid-cols-[96px_1fr] md:grid-cols-[120px_1fr] gap-5 md:gap-6 items-baseline`}
                >
                  <dt className="text-[20px] md:text-[24px] font-bold leading-[1.15] text-ink">
                    {row.figure}
                  </dt>
                  <dd className="text-[15px] md:text-[16px] leading-[1.65] text-mid">{row.text}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[15px] text-light leading-[1.6] border-t-[0.5px] border-rule pt-[22px]">
              {WHY.credentials}
            </p>
            <div className="flex flex-col gap-2 mt-4">
              {WHY.links.map((link) => (
                <Link key={link.href} href={link.href} className={TEXT_LINK}>
                  {link.label} &rarr;
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-start-1 lg:row-start-2"><WhatsAppButton pageName={WA_PAGE} dataCta={WHY.cta.dataCta} /></div>
        </div>
      </section>

      {/* ── 6. FROM THE BLOG ── */}
      <section id={HOME_BLOG.id} className={NEW_SECTION}>
        <Title eyebrow={HOME_BLOG.eyebrow} heading={HOME_BLOG.heading} />
        <div className={styles.posts}>
          {blogCards.map((card) => (
            <Link key={card.slug} href={`/blog/${card.slug}`} target="_blank" rel="noopener" className={styles.post}>
              <span className={styles.pq}>{card.line}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <span className={styles.pd}>
                {formatDate(card.date)}
                <b>{HOME_BLOG.read} &rarr;</b>
              </span>
            </Link>
          ))}
        </div>
        <p className={styles.allp}>
          <Link href={HOME_BLOG.allLink.href} target="_blank" rel="noopener" className={styles.lk}>
            {HOME_BLOG.allLink.label} &rarr;
          </Link>
        </p>
      </section>

      {/* ── 7. QUESTIONS ── */}
      <section className={SECTION}>
        <SectionHeader eyebrow={FAQ_SECTION.eyebrow} heading={FAQ_SECTION.heading} />
        <div className="max-w-[900px] border-b-[0.5px] border-rule">
          {HOME_FAQS.map((item, i) => (
            <details
              key={item.id}
              open={i === 0}
              className="faq-item border-t-[0.5px] border-rule"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] [&::-webkit-details-marker]:hidden">
                <h3 className="text-[18px] md:text-[20px] font-bold leading-[1.4] text-ink">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="faq-pm flex-shrink-0 text-[26px] leading-none text-red transition-transform duration-200"
                >
                  +
                </span>
              </summary>
              <div data-nosnippet>
                <div
                  className={`${BODY} pb-[26px] max-w-[760px] [&_p]:mb-3 [&_p:last-child]:mb-0 [&_a]:text-red [&_a]:underline hover:[&_a]:no-underline`}
                  dangerouslySetInnerHTML={{
                    __html: item.aHtml ?? `<p>${escapeHtml(item.a)}</p>`,
                  }}
                />
              </div>
            </details>
          ))}
        </div>
        <Link href={FAQ_SECTION.allLink.href} className={`${TEXT_LINK} inline-block mt-8`}>
          {FAQ_SECTION.allLink.label} &rarr;
        </Link>
      </section>

      {/* ── 8. HOW TO START ── */}
      <section id={START.id} className={NEW_SECTION}>
        <Title eyebrow={START.eyebrow} heading={START.heading} />
        <ol className={styles.steps}>
          {START.steps.map((step, i) => (
            <li key={step.title}>
              <b aria-hidden="true">{i + 1}</b>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 9. CONTACT ── continues from "How to start": no hairline, no top padding. */}
      <section id="contact" className={`reveal pb-14 md:pb-[72px] ${PAD} ${styles.sec}`}>
        <Title heading={CONTACT.heading} />
        <p className={styles.lead}>{CONTACT.lead}</p>
        <div className={styles.cgrid}>
          <div className={`${styles.cbox} ${styles.wbox}`}>
            <h3>{CONTACT.message.title}</h3>
            <p>{CONTACT.message.text}</p>
            <WhatsAppButton pageName={WA_PAGE} dataCta={CONTACT.message.whatsappCta} large />
            <dl className={styles.ways}>
              <div>
                <dt>{CONTACT.message.calendar.term}</dt>
                <dd>
                  <a
                    href={CONTACT.message.calendar.href}
                    data-cta={CONTACT.message.calendar.dataCta}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {CONTACT.message.calendar.label} &rarr;
                  </a>
                </dd>
              </div>
              <div>
                <dt>{CONTACT.message.callTerm}</dt>
                <dd>
                  <a href={`tel:${FACTS.phone.replace(/\s/g, "")}`}>{FACTS.phone}</a>
                </dd>
              </div>
              <div>
                <dt>{CONTACT.message.emailTerm}</dt>
                <dd>
                  <a href={`mailto:${FACTS.email}`} data-cta="contact-email">
                    {FACTS.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className={styles.cbox}>
            <h3>{CONTACT.form.title}</h3>
            <p>{CONTACT.form.text}</p>
            <ContactForm
              formActionUrl={formActionUrl}
              pageName={WA_PAGE}
              source="home"
              linkLocation="home-contact"
              variant="home"
            />
          </div>
        </div>
        <p className={styles.cfit}>{CONTACT.fit}</p>
      </section>

      <Reveal />
    </>
  );
}
