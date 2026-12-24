import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import HowToStart from "@/components/HowToStart";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BOOK, DAY, EXAMPLE_NOTE, FAQ, HERO, MORE, PARTS, STORY, TIME, WHAT, WHO } from "@/content/four-p";
import type { RedHeading } from "@/content/home";
import { ORG_ID, PERSON_ID } from "@/lib/site-schema";
import { SHARE_IMAGE } from "@/lib/share-image";
import { whatsappPageName } from "@/lib/whatsapp";
import s from "../home.module.css";
import c from "../msme-business-coach/coach.module.css";
import m from "../services/msme-consulting/msme.module.css";
import f from "./four-p.module.css";

// /4p-framework (handover, 24 Dec 2026): Plan, Pipeline, People and Process, one
// screen each, with the owner's own time over all four. Copy lives in
// content/four-p.ts. The page has no ".reveal" sections, so all text shows
// without JavaScript.

const WA_PAGE = whatsappPageName("/4p-framework");

const URL = "https://www.simpleworks.in/4p-framework";
const TITLE = "The Simpleworks 4P Framework | Strategy to Execution for MSMEs";
const DESCRIPTION =
  "The Simpleworks 4P Framework: Plan, Pipeline, People and Process. A simple way for MSME owners to run the business on a plan and a team, not on themselves.";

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
  "The Simpleworks 4P Framework is a simple way to run a founder-led business through four questions: Plan (where the business should go), Pipeline (where growth will come from), People (how the team delivers) and Process (how work moves without the owner).";

const LINE = "border-t-[0.5px] border-rule";
const COLUMN = "px-6 md:pr-[60px] md:pl-[132px]";
const SCREEN = `${f.fp} ${COLUMN} ${LINE}`;
const SECTION = `py-14 md:py-[72px] ${COLUMN} ${LINE}`;

const COLOURS = { green: f.green, blue: f.blue, red: f.stop };

function Huge({ heading }: { heading: RedHeading }) {
  return (
    <h2 className={f.huge}>
      {heading.text} <span className={f.red}>{heading.red}</span>
    </h2>
  );
}

/** A P word with its first letter in red. */
function Word({ name }: { name: string }) {
  return (
    <b>
      <i>{name[0]}</i>
      {name.slice(1)}
    </b>
  );
}

/** An example page, always with the line that says it is an example. */
function Sheet({ sheet }: { sheet: (typeof PARTS)[number]["sheet"] }) {
  return (
    <div>
      <div className={f.sheet}>
        <p className={f.sheetTitle}>{sheet.title}</p>
        <ul>
          {sheet.rows.map((row) => (
            <li key={row.line}>
              <div>
                {row.line}
                <small>{row.small}</small>
              </div>
              <em className={COLOURS[row.colour]}>{row.label}</em>
            </li>
          ))}
        </ul>
      </div>
      <p className={f.note}>{EXAMPLE_NOTE}</p>
    </div>
  );
}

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
        mainEntity: FAQ.items.map((f) => ({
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

      {/* ── 1. BANNER ── */}
      <section id="hero" className={f.open}>
        <h1>{HERO.h1}</h1>
        <p className={f.huge}>
          {HERO.heading.text} <span className={f.red}>{HERO.heading.red}</span>
        </p>
        <div className={f.button}>
          <WhatsAppButton pageName={WA_PAGE} dataCta={HERO.dataCta} large />
        </div>
        <Image
          src={HERO.image.src}
          alt={HERO.image.alt}
          width={1100}
          height={792}
          priority
          sizes="(min-width: 1020px) 900px, 100vw"
        />
      </section>

      {/* ── 2. THE OWNER'S DAY ── */}
      <section id="day" className={SCREEN}>
        <Huge heading={DAY.heading} />
        <table className={f.day}>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">{DAY.timeLabel}</span>
              </th>
              {DAY.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAY.rows.map(([time, today, after]) => (
              <tr key={time}>
                <th scope="row">{time}</th>
                <td data-l={DAY.columns[0]}>{today}</td>
                <td data-l={DAY.columns[1]}>{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={f.note}>{DAY.note}</p>
        <p className={f.cost}>
          {DAY.cost.text} <span className={f.red}>{DAY.cost.red}</span>
        </p>
      </section>

      {/* ── 3. WHAT IS IT? ── */}
      <section id="what" className={SCREEN}>
        <Huge heading={WHAT.heading} />
        <p className={f.say}>{WHAT.text}</p>
        <ul className={f.four}>
          {PARTS.map((part) => (
            <li key={part.id}>
              <a href={`#${part.id}`}>
                <Word name={part.name} />
                <span>
                  {part.question}
                  <small>{part.rhythm}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className={`${f.say} ${f.over}`}>
          {WHAT.over.text}
          <a href={WHAT.over.link.href} className={s.inline}>
            {WHAT.over.link.label}
          </a>
          .
        </p>
      </section>

      {/* ── 4 to 7. PLAN, PIPELINE, PEOPLE, PROCESS ── */}
      {PARTS.map((part) => (
        <section key={part.id} id={part.id} className={SCREEN}>
          <div className={f.part}>
            <div>
              <h2>
                <Word name={part.name} /> <span>{part.small}</span>
              </h2>
              <p className={f.question}>{part.question}</p>
              <p className={f.text}>{part.text}</p>
              {part.links.map((link) => (
                <Link key={link.href} href={link.href} className={f.link}>
                  {link.label} &rarr;
                </Link>
              ))}
            </div>
            <Sheet sheet={part.sheet} />
          </div>
        </section>
      ))}

      {/* ── 8. THE OWNER'S OWN TIME ── over all four, never a fifth P. */}
      <section id="time" className={SCREEN}>
        <Huge heading={TIME.heading} />
        <div className={`${f.part} ${f.time}`}>
          <div>
            <p className={f.question}>{TIME.name}</p>
            <p className={f.text}>{TIME.text}</p>
            <Link href={TIME.link.href} className={f.link}>
              {TIME.link.label} &rarr;
            </Link>
          </div>
          <Sheet sheet={TIME.sheet} />
        </div>
      </section>

      {/* ── 9. DOES IT WORK? ── The client stays unnamed everywhere. */}
      <section id="story" className={SCREEN}>
        <Huge heading={STORY.heading} />
        <p className={f.say}>{STORY.text}</p>
        <div className={f.story}>
          <div className={f.numbers}>
            {STORY.numbers.map((number) => (
              <div key={number.title} className={f.number}>
                <h3>{number.title}</h3>
                <p className={f.move}>
                  <span>
                    <small>{STORY.before}</small>
                    {number.from}
                  </span>
                  <em aria-hidden="true">&rarr;</em>
                  <span className={f.to}>
                    <small>{number.toLabel}</small>
                    {number.to}
                  </span>
                </p>
                <p>{number.note}</p>
              </div>
            ))}
          </div>
          <div className={f.did}>
            <h3>{STORY.didTitle}</h3>
            <dl>
              {STORY.did.map(([name, text]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <blockquote>
            <p>{STORY.quote}</p>
            <cite>{STORY.cite}</cite>
          </blockquote>
        </div>
        <p className={f.note}>
          {STORY.note}{" "}
          <Link href={STORY.link.href} className={s.lk}>
            {STORY.link.label} &rarr;
          </Link>
        </p>
      </section>

      {/* ── 10. WHO BUILT IT? ── */}
      <section id="premraj" className={SCREEN}>
        <div className={m.strip}>
          <Image
            src="/images/landing/prem-menon-portrait.webp"
            alt={WHO.portraitAlt}
            width={1024}
            height={1024}
            sizes="220px"
          />
          <div>
            <h2 className={s.h}>
              {WHO.heading.text} <span className={s.r}>{WHO.heading.red}</span>
            </h2>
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

      {/* ── 11. QUESTIONS ── */}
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

      {/* ── 12. HOW TO START ── */}
      <section id="book" className={`${SECTION} ${s.sec}`}>
        <HowToStart copy={BOOK} pageName={WA_PAGE} />
        <p className={c.also}>
          {MORE.text}
          {MORE.links.map((link, i) => (
            <span key={link.href}>
              {i > 0 && (i === MORE.links.length - 1 ? " and " : ", ")}
              <Link href={link.href} className={s.lk}>
                {link.label}
              </Link>
            </span>
          ))}
        </p>
      </section>

      {/* Phones only. */}
      <FloatingWhatsApp pageName={WA_PAGE} heroId="hero" hideWhileVisibleId="book" />
    </>
  );
}
