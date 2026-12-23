"use client";

import { useState } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Card } from "@/content/pricing";
import c from "./pricing.module.css";

// One price card. Both Reset options are in the HTML (so both prices can be
// read by search engines); CSS hides the one not selected.
export default function PriceCard({
  card,
  pageName,
  coversLabel,
  switchLabel,
}: {
  card: Card;
  pageName: string | null;
  coversLabel: string;
  switchLabel: string;
}) {
  const [selected, setSelected] = useState(0);
  const several = card.options.length > 1;
  const hidden = (i: number) => (i === selected ? "" : c.off);

  return (
    <article className={`${c.pc} ${card.tag ? c.first : ""}`}>
      <p className={c.tag}>{card.tag}</p>
      <div className={c.hd3}>
        <h3>
          Simple <span className="text-red">{card.word}</span>
        </h3>
        <p className={c.wh}>{card.where}</p>
      </div>
      <p className={c.nm}>&ldquo;{card.quote}&rdquo;</p>
      {several && (
        <div className={c.sw} role="group" aria-label={switchLabel}>
          {card.options.map((o, i) => (
            <button key={o.label} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
              {o.label}
            </button>
          ))}
        </div>
      )}
      {card.options.map((o, i) => (
        <p key={o.amount} className={`${c.amt} ${hidden(i)}`}>
          {o.amount} {o.per && <small>{o.per}</small>}
        </p>
      ))}
      {card.options.map((o, i) => (
        <p key={o.pay} className={`${c.pay} ${hidden(i)}`}>
          {o.pay}
        </p>
      ))}
      <WhatsAppButton pageName={pageName} dataCta={card.dataCta} message={card.message} />
      {card.options.map((o, i) => (
        <ul key={o.amount} className={`${c.ticks} ${hidden(i)}`}>
          {o.ticks.map((tick) => (
            <li key={tick}>{tick}</li>
          ))}
        </ul>
      ))}
      <p className={c.more}>
        <a href={`#${card.anchor}`}>{coversLabel} &darr;</a>
      </p>
    </article>
  );
}
