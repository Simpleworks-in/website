"use client";

import { useEffect, useRef, useState } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";
import { FACTS } from "../../content/facts";
import s from "@/app/home.module.css";
import h from "./HowToStart.module.css";

// "How to start" on the homepage, coach, startup mentor, family business, MSME
// consulting and small business pages
// (handover, 24 Dec 2026). The reader taps a choice and its words go into the
// WhatsApp message, on the page and in the button's link. Nothing is sent or
// stored by the site. The page supplies the <section> and all page-specific text.
// Pass `selected` and `onSelect` when the page keeps the choice itself.
export type HowToStartCopy = {
  eyebrow: string;
  heading: { text: string; red: string };
  ask: string;
  /** Words on either side of the ones that change; straight quotes, as typed into WhatsApp. */
  message: { before: string; after: string };
  /** Used in the message until something is tapped. */
  startingWords: string;
  choices: { label: string; words: string }[];
  steps: { title: string; red: string; rest?: string; text: string }[];
  dataCta: string;
};

const SHARED = {
  messageLabel: "Your message to me",
  hint: "It opens in WhatsApp. You can change the words before you send it.",
  direct: "Reach me directly",
  whatsapp: "WhatsApp Premraj",
  calendar: { label: "Choose a slot in my calendar", href: "https://calendar.app.google/rVCgwR2PUwPorN658" },
};

const curly = (text: string) => text.replace(/'/g, "’");

function LineIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="-1 -1 26 26"
      aria-hidden="true"
      fill="none"
      className="stroke-red"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export default function HowToStart({
  copy,
  pageName,
  selected,
  onSelect,
}: {
  copy: HowToStartCopy;
  pageName: string | null;
  /** Position in copy.choices, or null for none. */
  selected?: number | null;
  onSelect?: (index: number) => void;
}) {
  const [own, setOwn] = useState<number | null>(null);
  const shared = selected !== undefined;
  const chosen = shared ? selected : own;
  const choose = onSelect ?? setOwn;
  const words = chosen === null ? copy.startingWords : copy.choices[chosen].words;
  const fieldset = useRef<HTMLFieldSetElement>(null);

  // A choice tapped before the page's JavaScript was ready.
  useEffect(() => {
    const inputs = [...(fieldset.current?.querySelectorAll<HTMLInputElement>("input") ?? [])];
    const early = inputs.findIndex((input) => input.checked);
    if (early >= 0) choose(early);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { before, after } = copy.message;

  return (
    <>
      <p className={s.eb}>{copy.eyebrow}</p>
      <h2 className={s.h}>
        {copy.heading.text} <span className={s.r}>{copy.heading.red}</span>
      </h2>

      <div className={h.go}>
        <fieldset ref={fieldset}>
          <legend>{copy.ask}</legend>
          <div className={h.opts}>
            {copy.choices.map((choice, i) => (
              <label key={choice.label}>
                <input
                  type="radio"
                  name="topic"
                  value={choice.words}
                  autoComplete="off"
                  checked={shared ? chosen === i : undefined}
                  onChange={() => choose(i)}
                />
                <span>{choice.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className={h.send}>
          <p className={h.lab}>{SHARED.messageLabel}</p>
          <p className={h.msg} aria-live="polite" aria-atomic="true">
            {curly(before)}
            <b>{words}</b>
            {curly(after)}
          </p>
          <WhatsAppButton pageName={pageName} dataCta={copy.dataCta} message={`${before}${words}${after}`} large />
          <p className={h.hint}>{SHARED.hint}</p>
        </div>
      </div>

      <ol className={`${s.steps} ${h.then}`}>
        {copy.steps.map((step, i) => (
          <li key={step.title}>
            <b aria-hidden="true">{i + 1}</b>
            <h3>
              {step.title} <span className={s.r}>{step.red}</span>
              {step.rest && ` ${step.rest}`}
            </h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>

      <div className={h.or}>
        <span>{SHARED.direct}</span>
        <a href={whatsappLink(pageName)} data-cta="contact-whatsapp" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={23} className="!mr-0" />
          {SHARED.whatsapp}
        </a>
        <a href={SHARED.calendar.href} data-cta="contact-calendar" target="_blank" rel="noopener noreferrer">
          <LineIcon>
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M3 9.5h18M8 2v4M16 2v4M7.5 13.5h.01M12 13.5h.01M16.5 13.5h.01M7.5 17h.01M12 17h.01" />
          </LineIcon>
          {SHARED.calendar.label}
        </a>
        <a href={`tel:${FACTS.phone.replace(/\s/g, "")}`}>
          <LineIcon>
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
          </LineIcon>
          {FACTS.phone}
        </a>
        <a href={`mailto:${FACTS.email}`} data-cta="contact-email">
          <LineIcon>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <polyline points="2,4 12,13 22,4" />
          </LineIcon>
          {FACTS.email}
        </a>
      </div>
    </>
  );
}
