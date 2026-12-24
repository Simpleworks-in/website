// All /services/msme-consulting copy except the questions (lib/faqs.ts), in page
// order (handover, 24 Dec 2026). For an owner with one problem he wants fixed.
//
// Rules: no programme prices on this page, and never name either client in STORY.
import type { HowToStartCopy } from "@/components/HowToStart";
import { FACTS } from "../../content/facts";
import { OVER_ALL_FOUR } from "@/content/four-p";

export const HERO = {
  h1: "MSME Strategy Consultant in Bangalore & India",
  heading: { text: "One problem is holding your business back.", red: "Let’s fix that one first." },
  text: "As an MSME consultant, I find the real cause and fix it with your team. You know the fee and the end date before we begin.",
  hello: { bold: "I’m Premraj Menon.", text: "You will speak to me and work with me, not a junior team.", portraitAlt: "Premraj Menon" },
  dataCta: "hero",
  link: { label: "See what changed for two owners", href: "#story" },
  fitLabel: "This is for you if:",
  points: [`${FACTS.revenueRange} revenue`, "20+ people", "Founder-led or family-run", "You want one problem fixed"],
  imageAlt: "Illustration of an MSME owner explaining his problem to Premraj Menon across a table, with one red circle drawn on the paper between them",
};

const STALLED = "Growth has stalled";
const DEPENDS = "Everything depends on you";

// The six problems. One choice is shared by sections 4, 7 and 9, so their order
// must match the first six BOOK.choices below.
export const PROBLEMS = [
  {
    group: STALLED,
    quote: "Sales have stopped growing.",
    text: "Everyone is busy, but last year’s numbers are this year’s numbers.",
    ask: "Which customers bought less from you this year, and do you know why?",
    area: "Pipeline",
    start: "We look at who buys from you today, and find where the next customers will come from.",
  },
  {
    group: STALLED,
    quote: "We sell more but earn less.",
    text: "Costs and discounts rise faster than the money coming in.",
    ask: "Which customer looks big in sales, but leaves you very little at the end of the month?",
    area: "Plan",
    start: "We find out which customers and products really make you money, and which don’t.",
  },
  {
    group: STALLED,
    quote: "The market has changed on us.",
    text: "Customers or competitors have moved, and the old way isn’t working.",
    ask: "What did a customer tell you this year that you had never heard before?",
    area: "Plan",
    start: "We look at what has changed, and choose the three or four things to do about it.",
  },
  {
    group: DEPENDS,
    quote: "Every decision comes to me.",
    text: "You can’t step away for a week.",
    ask: "What did your team ask you this week that they could have decided themselves?",
    area: "Process",
    start: "We list the decisions you take, and agree which ones your team can take without you.",
  },
  {
    group: DEPENDS,
    quote: "The business depends on me.",
    text: "If you stepped back, it would slow down or stop.",
    ask: "If you were away for two weeks, what would stop first?",
    area: "People",
    start: "We write down how the work gets done and who owns it, so it runs when you are away.",
  },
  {
    group: DEPENDS,
    quote: "I have plans, but things don’t get done.",
    text: "Everyone agrees in the meeting. Then nothing moves.",
    ask: "What did you decide three months ago that has still not moved?",
    area: "People",
    start: "We put one name against every task, and check it every week.",
  },
];

export const SIGNS = {
  eyebrow: "Does this sound like your business?",
  heading: { text: "Which one hurts most", red: "this quarter?" },
  lead: "You may have more than one. Tap the one you would fix first.",
  groups: [STALLED, DEPENDS],
  answerLabel: "My first question to you",
  beforeChoice: "Tap a problem above, and I will ask you what I would ask on our first call.",
  startLabel: "Where we would start:",
  dataCta: "recognise",
  smaller: {
    text: "Is your business smaller than ₹10 crore? See ",
    link: { label: "consulting for small business owners", href: "/services/small-business-consulting" },
  },
};

export const WHO = {
  portraitAlt: "Premraj Menon, MSME consultant in Bangalore",
  eyebrow: "Who I am",
  heading: { text: "I have sat on your side of the table.", red: "39+ years in business, the last 10 inside MSMEs." },
  text: "I rose from Sales Trainee in 1987 to Chief Operating Officer of Tata Docomo, Kerala, and coached around 3,000 MSME dealers and distributors on the way. That is why I can see quickly where a business like yours is stuck.",
  small: "Premraj Menon. Executive programmes at IIM Bangalore and the Ross School of Business, University of Michigan. ",
  link: { label: "About me", href: "/about" },
};

export const STORY = {
  eyebrow: "Has it worked for others?",
  heading: { text: "Two owners, two problems.", red: "Here is what changed." },
  labels: { before: "Where they started", did: "What we did", now: "What changed" },
  stories: [
    {
      label: "Growth had stalled",
      title: "Growth is moving beyond two customers.",
      client: "Automobile components, Bangalore",
      before: "Sales flat for two years. Two customers took most of the output.",
      did: "Listed many more possible buyers, and opened the spare parts market through distributors.",
      now: "New business customers are signing on. The first distributor is on board.",
      note: "Simple Diagnostic. Client details are confidential.",
    },
    {
      label: "Everything depended on the owner",
      title: "The owner is getting his day back.",
      client: "Family-run manufacturer, bulk chemicals",
      before: "Almost everything ran through him. Nothing was written down.",
      did: "In 60 days, wrote down who decides what, and moved work to people who had time.",
      now: "The regular decisions he takes himself are going from 12 to 7. No one new was hired.",
      note: "Changes still under way. Industry and location changed to protect the client’s confidentiality.",
    },
  ],
  not: {
    title: "What I don’t do",
    text: "If you need one of these, I will tell you on the first call.",
    items: [
      "Shop floor, production or plant engineering",
      "Udyam, GST or any other registration",
      "Tax, accounts or compliance",
      "Loans or project reports",
    ],
  },
  link: { label: "Read all client stories", href: "/client-success-stories" },
};

export const HOW = {
  eyebrow: "How we work together",
  heading: { text: "We start with your problem,", red: "not with a long report." },
  lead: {
    before: "Most problems in an MSME come down to one of four areas. This is the Simpleworks ",
    link: { label: "4P framework", href: "/4p-framework" },
    after: ". We work on the one that is holding you back.",
  },
  saidLabel: "If you said",
  // `problems` are positions in PROBLEMS.
  boxes: [
    {
      title: STALLED,
      areas: [
        { name: "Plan", text: "Three or four priorities for the year, chosen from where you really make money.", problems: [1, 2], link: { label: "Quarterly goals", href: "/services/okr-consulting" } },
        {
          name: "Pipeline",
          text: "The right customers, products and channels, beyond the few you depend on.",
          problems: [0],
          link: { label: "Sales and distribution", href: "/services/gtm-consulting" },
        },
      ],
    },
    {
      title: DEPENDS,
      areas: [
        {
          name: "People",
          text: "One owner and one date for every task, and a check every week.",
          problems: [4, 5],
          link: { label: "Getting plans done", href: "/services/execution-consulting" },
        },
        {
          name: "Process",
          text: "How the work is done and who decides what, written down with limits.",
          problems: [3],
          link: null,
        },
      ],
    },
  ],
  over: OVER_ALL_FOUR,
  stepsHeading: { red: "Small first step.", text: "You decide if there is a second." },
  steps: [
    {
      label: "First",
      title: "Quick introductory call",
      size: "Free",
      sizeNote: "",
      text: "You tell me the problem. I tell you honestly whether I can help.",
      endLabel: "If I can’t help",
      end: "I say so, and it ends there.",
    },
    {
      label: "Then",
      title: "Simple Diagnostic",
      size: "Half a day",
      sizeNote: "fixed fee",
      text: "We work through the one problem you named, in person or online. Within a week you have the real cause and what to do first, in writing.",
      endLabel: "You can stop here",
      end: "Your team takes it forward. I won’t push you into the next step.",
    },
    {
      label: "Only if you need it",
      title: "Simple Reset",
      size: "30 or 60 days",
      sizeNote: "fixed fee",
      text: "I come to your office once a week. In 30 days you have the plan. In 60, the fix is in place with your team.",
      endLabel: "At the end of 60 days",
      end: "Your team runs it without me.",
    },
  ],
  below: [
    { text: "Already know the cause? You can go straight to the Reset. ", link: { label: "See Pricing", href: "/programmes" } },
    { text: "Want someone beside you through the year instead? See ", link: { label: "MSME business coach", href: "/msme-business-coach" } },
  ],
};

export const FAQ = {
  eyebrow: "Questions",
  heading: { text: "What owners ask before", red: "the first call." },
  allLink: { label: "See all questions", href: "/simpleworks-questions" },
};

export const BOOK: HowToStartCopy = {
  eyebrow: "How to start",
  heading: { text: "Tell me", red: "what is stuck." },
  ask: "Tap the one that hurts most",
  message: { before: "Hi Premraj, I'm on your website's MSME consulting page. I need help because ", after: ". Can we speak?" },
  startingWords: "something is stuck",
  choices: [
    { label: "Sales have stopped growing", words: "our sales have stopped growing" },
    { label: "We sell more but earn less", words: "we sell more but earn less" },
    { label: "The market has changed", words: "the market has changed on us" },
    { label: "Every decision comes to me", words: "every decision comes to me" },
    { label: "The business depends on me", words: "the business depends on me" },
    { label: "Plans don’t get done", words: "I have plans, but things don’t get done" },
    { label: "I am not sure", words: "something is stuck, and I am not sure what" },
  ],
  steps: [
    { title: "I reply within", red: "one business day", text: "Myself, not an assistant." },
    { title: "We have a", red: "quick introductory call", text: "It is free. I tell you honestly whether I can help." },
    { title: "You decide", red: "if you want to go on", text: "You know the fee and the end date before we begin." },
  ],
  dataCta: "final-cta",
};

/** Replaces BOOK.ask once a problem has been tapped in section 4. */
export const ASK_AGAIN = "You have already told me. Tap another to change it.";

export const ALSO = {
  before: "Also read: ",
  first: { label: "why most Indian MSMEs have no real strategy", href: "/blog/why-90-of-indian-msm-es-have-no-real-strategy-and-the-3-step-fix" },
  second: { label: "why a focused consulting firm delivers more", href: "/blog/msme-consulting-why-a-focused-firm-delivers-more-than-a-full-service-one" },
  third: { label: "who is your customer, really?", href: "/blog/who-is-your-customer-really" },
};
