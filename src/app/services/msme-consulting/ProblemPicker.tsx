"use client";

import { useRef } from "react";
import { ProblemButton, ProblemOption, useEarlyProblem, useProblemChoice } from "@/components/ProblemChoice";
import { PROBLEMS, SIGNS } from "@/content/msme";
import s from "../../home.module.css";
import m from "./msme.module.css";

/** Section 4: the six problems and the answer box. */
export function ProblemPicker({ pageName }: { pageName: string | null }) {
  const { problem: chosen } = useProblemChoice();
  const picker = useRef<HTMLDivElement>(null);
  const problem = chosen === null ? undefined : PROBLEMS[chosen];
  useEarlyProblem(picker);

  return (
    <>
      <div ref={picker} className={m.pick}>
        {SIGNS.groups.map((group) => (
          <fieldset key={group}>
            <legend>{group}</legend>
            {PROBLEMS.map(
              (item, i) =>
                item.group === group && <ProblemOption key={item.quote} index={i} quote={item.quote} text={item.text} />,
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
        <ProblemButton pageName={pageName} dataCta={SIGNS.dataCta} />
      </div>
    </>
  );
}

/** Section 7: a problem's words, red and bold when it is the chosen one. */
export function Said({ index }: { index: number }) {
  const { problem } = useProblemChoice();
  return <span className={problem === index ? m.hit : undefined}>&ldquo;{PROBLEMS[index].quote}&rdquo;</span>;
}
