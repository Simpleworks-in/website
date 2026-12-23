// All /programmes copy except the FAQ (app/programmes/faqs.ts), in page order
// (handover, 23 Dec 2026). Fees come from lib/programmes.ts. Never on this
// page: the coach page's first-month promise, GST, a price per hour, "most
// popular", or a client or competitor's name.
import { PRICES, price } from "@/lib/programmes";
import { BOOK as COACH_BOOK } from "@/content/coach";

export const TOP = {
  h1: "Business Consultant Fees & Programmes for MSMEs",
  large: { text: "Know my fees", red: "before we start the engagement." },
  text: "One fixed price for each programme, the same for every owner. You work with me, Premraj Menon, from the first call to the last visit.",
  covers: "What it covers",
};

const enquiry = (name: string) =>
  `Hi Premraj, I'm on your website's pricing page and I'm interested in ${name}. Can we speak?`;

export type Option = {
  /** Switch label; only the Reset has two options. */
  label?: string;
  amount: string;
  per?: string;
  pay: string;
  ticks: string[];
};

export type Card = {
  /** Second word of the programme name; "Simple" is the first. */
  word: string;
  /** Id of the matching box under "What each programme covers". */
  anchor: string;
  tag?: string;
  where: string;
  quote: string;
  dataCta: string;
  message: string;
  options: Option[];
};

export const GROUPS: { title: string; sub: string; cards: Card[] }[] = [
  {
    title: "Consulting",
    sub: "Fix your one-time problems",
    cards: [
      {
        word: "Diagnostic",
        anchor: "simple-diagnostic",
        tag: "Not sure? Start here",
        where: "In person or online",
        quote: "Something is wrong. I can’t see what.",
        dataCta: "pricing-diagnostic",
        message: enquiry("the Simple Diagnostic"),
        options: [
          {
            amount: price("diagnostic"),
            pay: "One time. Paid after our first call, before we begin.",
            ticks: ["A three-hour working session on the one problem you name", "A written brief within a week", "One clear answer: what to do first"],
          },
        ],
      },
      {
        word: "Reset",
        anchor: "simple-reset",
        where: "In person, at your office",
        quote: "I know the problem. Help us fix it.",
        dataCta: "pricing-reset",
        message: enquiry("the Simple Reset"),
        options: [
          {
            label: "30 days",
            amount: price("reset30"),
            pay: "For 30 days. Paid at the end of the month.",
            ticks: ["Four visits, one a week", "The real cause, and what it costs you in rupees", "A one-page plan your team can carry out"],
          },
          {
            label: "60 days",
            amount: price("reset60"),
            pay: "For 60 days. Paid in two monthly parts.",
            ticks: ["Eight visits, one a week", "Everything in the 30 days", "I stay four more weeks, until your team runs the weekly review"],
          },
        ],
      },
    ],
  },
  {
    title: "Coaching",
    sub: "Work with me for a longer duration",
    cards: [
      {
        word: "Counsel",
        anchor: "simple-counsel",
        where: "In person, in Bangalore",
        quote: "I want an experienced person beside me.",
        dataCta: "pricing-counsel",
        message: enquiry("the Simple Counsel"),
        options: [
          {
            amount: price("counsel"),
            per: "a month",
            pay: "Paid at the end of each month. Three-month minimum.",
            ticks: ["Two days a month at your office", "WhatsApp me between visits", "A business review every quarter"],
          },
        ],
      },
      {
        word: "Advisory",
        anchor: "simple-advisory",
        where: "Online, anywhere in India",
        quote: "I want the same, but I am outside Bangalore.",
        dataCta: "pricing-advisory",
        message: enquiry("the Simple Advisory"),
        options: [
          {
            amount: price("advisory"),
            per: "a month",
            pay: "Paid at the end of each month. Three-month minimum.",
            ticks: ["Two online sessions a month, 90 minutes each", "A short written summary after each one", "Start directly, no Diagnostic needed"],
          },
        ],
      },
    ],
  },
];

export const SWITCH_LABEL = "Length of the Simple Reset";

export const CUSTOM = {
  word: "Custom Engagement",
  text: "If your problem does not fit any of the above, we create a customised programme for your requirement. We agree on the scope, the duration and one fixed price in writing before we begin.",
  dataCta: "pricing-custom",
  message: enquiry("a Simple Custom Engagement"),
};

export const TERMS = ["Fixed fee, agreed before we start", "No hourly billing", "No surprise invoice", "We sign an NDA if required"];
export const TRAVEL = "Travel outside Bangalore is charged at actuals.";

export const COVERS = {
  eyebrow: "What you get",
  heading: { text: "What each programme covers,", red: "and what it does not." },
  lead: "The same four answers for each one, so you can compare them.",
  labels: ["What we do together", "What you have at the end", "Our time together", "What it does not include"],
  // `answers` follows the order of `labels`.
  boxes: [
    {
      id: "simple-diagnostic",
      word: "Diagnostic",
      line: "A health check on the one problem you name.",
      prices: [`${price("diagnostic")} · half a day`],
      links: [
        { label: "What the Diagnostic covers", href: "/business-growth-review" },
        { label: "See a sample report", href: "/sample-diagnostic-report" },
      ],
      answers: [
        "You tell me what feels wrong: sales have stalled, a channel is not performing, work keeps slipping. We go through it until the cause is clear.",
        "You know what is working, what is not and why, in writing. And the one thing to do first.",
        "One three-hour session, or two or three shorter ones online. Then one hour to go through the brief with you.",
        "Putting the fix in place. Your team can do that, or we do it together in a Reset. If you want to stop here, you can.",
      ],
    },
    {
      id: "simple-reset",
      word: "Reset",
      line: "You bring the problem. We find the cause, design the fix and put it to work.",
      prices: [`${price("reset30")} for 30 days`, `${price("reset60")} for 60 days`],
      links: [],
      answers: [
        "In the first four weeks we find the real cause, put a rupee cost on each gap and decide what to fix first. In the 60 days, I work with your managers for four more weeks while the fix goes in.",
        "30 days: a one-page plan with what to do, who owns it and by when. 60 days: the fix in place, and a weekly review your team runs without me.",
        "One visit a week at your office. Four visits in 30 days, eight in 60.",
        "Slide decks, or running your sales team for you. In the 30 days, your team carries out the plan.",
      ],
    },
    {
      id: "simple-counsel",
      word: "Counsel",
      line: "A business mentor beside you, every month, in person in Bangalore.",
      prices: [`${price("counsel")} a month`],
      links: [{ label: "More about one-to-one coaching", href: "/msme-business-coach" }],
      answers: [
        "We work on what is on your desk that month: a hire, a price change, a new market, a difficult family conversation.",
        "Decisions you have thought through with someone experienced, and a review every quarter of how the business is doing.",
        "Two days a month at your office. WhatsApp in between, for decisions that cannot wait.",
        "Reports. This is thinking time, not documents.",
      ],
    },
    {
      id: "simple-advisory",
      word: "Advisory",
      line: "One-to-one business coaching online, anywhere in India.",
      prices: [`${price("advisory")} a month`],
      links: [{ label: "More about one-to-one coaching", href: "/msme-business-coach" }],
      answers: [
        "You bring what you are stuck on. We work through it online, one to one, and decide what you do next.",
        "A short written summary after each session, with what we decided.",
        "Two sessions a month, 90 minutes each.",
        "Visits, WhatsApp between sessions and the quarterly review. Those come with the Counsel.",
      ],
    },
  ],
};

// The sum follows the Counsel fee. The sales figure is the example.
const year = PRICES.counsel * 12;
const exampleSalesCrore = 10;

export const WORTH = {
  eyebrow: "Is it worth it?",
  heading: { text: "Don’t compare my fee with another fee.", red: "Compare it with your problem." },
  askTitle: "What is the problem costing you?",
  ask: [
    "The customer who left this year. What were they worth?",
    "The stock and payments that are stuck. How much money is that?",
    "The orders you did not chase, because your day was full.",
  ],
  costTitle: "What do I cost?",
  rows: [
    ["Simple Counsel, a full year", `${price("counsel")} × 12 = ₹${year / 100000} lakh`],
    ["Your sales, for example", `₹${exampleSalesCrore} crore`],
  ],
  share: ["My fee, as a share of your sales", `${Number(((year / (exampleSalesCrore * 10000000)) * 100).toFixed(1))}%`],
  honest: { before: "If your problem costs you less than my fee,", red: "you don’t need me yet.", after: "I will tell you so on the first call." },
};

export const QUESTIONS = {
  eyebrow: "Questions",
  heading: { text: "Fees, payment", red: "and where to start." },
  all: { label: "See all questions", href: "/simpleworks-questions" },
};

export const START = {
  eyebrow: "How to start",
  heading: { text: "Not sure which one?", red: "Let’s start with a conversation." },
  text: "One line is enough. We have a short introductory call, and I tell you honestly whether I can help and which programme fits.",
  dataCta: "programmes-closing",
  message: "Hi Premraj, I'm on your website's pricing page. This is what is happening in my business: ",
  calendar: COACH_BOOK.calendar,
  callTerm: COACH_BOOK.callTerm,
  emailTerm: COACH_BOOK.emailTerm,
};
