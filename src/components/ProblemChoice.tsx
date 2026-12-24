"use client";

import { createContext, useContext, useEffect, useState } from "react";
import HowToStart, { type HowToStartCopy } from "@/components/HowToStart";
import WhatsAppButton from "@/components/WhatsAppButton";

// One choice for the whole page, on /services/msme-consulting and
// /services/small-business-consulting: the problem tapped near the top is
// already selected in "How to start", and the other way round.
// `chosen` is a position in book.choices. The first `problems` of them are the
// problems listed near the top, in the same order; the last one ("I am not
// sure", "Something else") clears that list.
type Choice = {
  chosen: number | null;
  /** The chosen problem, or null for none and for the last choice. */
  problem: number | null;
  /** The message with the chosen words, or undefined when there is no problem. */
  message: string | undefined;
  /** True once a problem was tapped in the list near the top. */
  told: boolean;
  choose: (index: number, told?: boolean) => void;
  book: HowToStartCopy;
  askAgain: string;
};

const ChoiceContext = createContext<Choice | null>(null);

export function useProblemChoice(): Choice {
  const choice = useContext(ChoiceContext);
  if (!choice) throw new Error("useProblemChoice needs a ProblemProvider");
  return choice;
}

export function ProblemProvider({
  book,
  askAgain,
  problems,
  children,
}: {
  book: HowToStartCopy;
  /** Replaces book.ask once a problem has been tapped near the top. */
  askAgain: string;
  problems: number;
  children: React.ReactNode;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [told, setTold] = useState(false);
  const choose = (index: number, fromList = false) => {
    setChosen(index);
    if (fromList) setTold(true);
  };
  const problem = chosen !== null && chosen < problems ? chosen : null;
  const message =
    problem === null ? undefined : `${book.message.before}${book.choices[problem].words}${book.message.after}`;
  return (
    <ChoiceContext.Provider value={{ chosen, problem, message, told, choose, book, askAgain }}>
      {children}
    </ChoiceContext.Provider>
  );
}

/** Picks up a problem tapped before the page's JavaScript was ready. */
export function useEarlyProblem(list: React.RefObject<HTMLElement | null>) {
  const { choose } = useProblemChoice();
  useEffect(() => {
    const early = list.current?.querySelector<HTMLInputElement>("input:checked");
    if (early) choose(Number(early.value), true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** One row of the list: a radio button with the whole row as its label. */
export function ProblemOption({ index, quote, text }: { index: number; quote: string; text?: string }) {
  const { problem, choose } = useProblemChoice();
  return (
    <label>
      <input
        type="radio"
        name="problem"
        value={index}
        autoComplete="off"
        checked={problem === index}
        onChange={() => choose(index, true)}
      />
      <span>
        <b>&ldquo;{quote}&rdquo;</b>
        {text}
      </span>
    </label>
  );
}

/** The WhatsApp button, with the chosen problem in its message. */
export function ProblemButton({ pageName, dataCta }: { pageName: string | null; dataCta: string }) {
  const { message } = useProblemChoice();
  return <WhatsAppButton pageName={pageName} dataCta={dataCta} message={message} />;
}

/** The shared "How to start", tied to the same choice. */
export function ProblemStart({ pageName }: { pageName: string | null }) {
  const { chosen, told, choose, book, askAgain } = useProblemChoice();
  return (
    <HowToStart
      copy={told ? { ...book, ask: askAgain } : book}
      pageName={pageName}
      selected={chosen}
      onSelect={(index) => choose(index)}
    />
  );
}
