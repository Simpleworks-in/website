"use client";

import { useRef } from "react";
import { ProblemOption, useEarlyProblem, useProblemChoice } from "@/components/ProblemChoice";
import { PROBLEMS, SIGNS } from "@/content/small-business";
import s from "../../home.module.css";
import m from "../msme-consulting/msme.module.css";
import b from "./small-business.module.css";

/** The six problems, and what we would find out about the chosen one. */
export default function ProblemPicker() {
  const { problem: chosen } = useProblemChoice();
  const picker = useRef<HTMLDivElement>(null);
  const problem = chosen === null ? undefined : PROBLEMS[chosen];
  useEarlyProblem(picker);

  return (
    <>
      <div ref={picker} className={`${m.pick} ${b.six}`}>
        <fieldset>
          <legend className="sr-only">{SIGNS.legend}</legend>
          <div className={b.rows}>
            {PROBLEMS.map((item, i) => (
              <ProblemOption key={item.quote} index={i} quote={item.quote} />
            ))}
          </div>
        </fieldset>
      </div>
      <div className={b.find} aria-live="polite" aria-atomic="true">
        <div>
          <p className={s.sn}>{SIGNS.findLabel}</p>
          <p className={b.answer}>{problem ? problem.find : SIGNS.findBefore}</p>
        </div>
        <div>
          <p className={s.sn}>{SIGNS.readyLabel}</p>
          <p className={b.answer}>{problem ? problem.ready : SIGNS.readyBefore}</p>
          <p className={b.note}>{SIGNS.readyNote}</p>
        </div>
      </div>
    </>
  );
}
