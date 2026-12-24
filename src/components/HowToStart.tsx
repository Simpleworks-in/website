"use client";

import { useEffect, useRef, useState } from "react";
import ContactLinks from "@/components/ContactLinks";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";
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
};

const curly = (text: string) => text.replace(/'/g, "’");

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
        <ContactLinks />
      </div>
    </>
  );
}
