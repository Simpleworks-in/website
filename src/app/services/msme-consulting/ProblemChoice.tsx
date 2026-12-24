"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import HowToStart from "@/components/HowToStart";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ASK_AGAIN, BOOK, PROBLEMS, SIGNS } from "@/content/msme";
import s from "../../home.module.css";
import m from "./msme.module.css";

// One choice for the whole page: the problem tapped in section 4 turns red in
// section 7 and is already selected in section 9, and the other way round.
// `chosen` is a position in BOOK.choices; the first six are PROBLEMS, the
// seventh is "I am not sure", which clears section 4.
type Choice = {
  chosen: number | null;
  /** True once a problem was tapped in section 4. */
  told: boolean;
  choose: (index: number, told?: boolean) => void;
};

const ChoiceContext = createContext<Choice>({ chosen: null, told: false, choose: () => {} });

export function ProblemProvider({ children }: { children: React.ReactNode }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [told, setTold] = useState(false);
  const choose = (index: number, fromProblems = false) => {
    setChosen(index);
    if (fromProblems) setTold(true);
  };
  return <ChoiceContext.Provider value={{ chosen, told, choose }}>{children}</ChoiceContext.Provider>;
}

/** Section 4: the six problems and the answer box. */
export function ProblemPicker({ pageName }: { pageName: string | null }) {
  const { chosen, choose } = useContext(ChoiceContext);
  const picker = useRef<HTMLDivElement>(null);
  const problem = chosen === null ? undefined : PROBLEMS[chosen];

  // A problem tapped before the page's JavaScript was ready.
  useEffect(() => {
    const early = picker.current?.querySelector<HTMLInputElement>("input:checked");
    if (early) choose(Number(early.value), true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div ref={picker} className={m.pick}>
        {SIGNS.groups.map((group) => (
          <fieldset key={group}>
            <legend>{group}</legend>
            {PROBLEMS.map(
              (item, i) =>
                item.group === group && (
                  <label key={item.quote}>
                    <input
                      type="radio"
                      name="problem"
                      value={i}
                      autoComplete="off"
                      checked={chosen === i}
                      onChange={() => choose(i, true)}
                    />
                    <span>
                      <b>&ldquo;{item.quote}&rdquo;</b>
                      {item.text}
                    </span>
                  </label>
                ),
            )}
          </fieldset>
        ))}
      </div>
      <div className={m.answer}>
        <div aria-live="polite" aria-atomic="true">
          <p className={s.sn}>{SIGNS.answerLabel}</p>
          <p className={m.question}>{problem ? problem.ask : SIGNS.beforeChoice}</p>
          {problem && (
            <p className={m.start}>
              {SIGNS.startLabel} {problem.area}. {problem.start}
            </p>
          )}
        </div>
        <WhatsAppButton
          pageName={pageName}
          dataCta={SIGNS.dataCta}
          message={
            problem && chosen !== null
              ? `${BOOK.message.before}${BOOK.choices[chosen].words}${BOOK.message.after}`
              : undefined
          }
        />
      </div>
    </>
  );
}

/** Section 7: a problem's words, red and bold when it is the chosen one. */
export function Said({ index }: { index: number }) {
  const { chosen } = useContext(ChoiceContext);
  return <span className={chosen === index ? m.hit : undefined}>&ldquo;{PROBLEMS[index].quote}&rdquo;</span>;
}

/** Section 9: the shared "How to start", tied to the same choice. */
export function ProblemStart({ pageName }: { pageName: string | null }) {
  const { chosen, told, choose } = useContext(ChoiceContext);
  return (
    <HowToStart
      copy={told ? { ...BOOK, ask: ASK_AGAIN } : BOOK}
      pageName={pageName}
      selected={chosen}
      onSelect={(index) => choose(index)}
    />
  );
}
