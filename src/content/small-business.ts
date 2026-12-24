// All /services/small-business-consulting copy, FAQ included, in page order
// (handover, 24 Dec 2026). The page sells one thing: the half-day Diagnostic on
// one problem, for owners with ₹2–20 crore revenue. Coaching belongs to
// /msme-business-coach.
//
// Rules: never name the client in STORY, and keep the brief marked as an
// example. The fee comes from lib/programmes.ts.
import type { HowToStartCopy } from "@/components/HowToStart";
import { price } from "@/lib/programmes";

const FEE = price("diagnostic");

export const HERO = {
  h1: "Small Business Consultant in India",
  heading: { text: "Stuck on one business problem?", red: "Let’s find the real cause in half a day." },
  text: "You name the problem. We work through it together, online. You get the cause and the first thing to do, in writing.",
  fee: `${FEE} fixed. Online.`,
  dataCta: "hero",
  link: { label: "See what the fee covers", href: "#fee" },
  fitLabel: "This is for you if:",
  points: ["₹2–20 crore revenue", "You run the business yourself", "You can name one problem", "You will act on the answer"],
  imageAlt: "Illustration of a small business owner in his warehouse, writing in his account book during a video call with Premraj Menon",
};

// One choice is shared by this list and "How to start", so the order must match
// the first six BOOK.choices below.
export const PROBLEMS = [
  {
    quote: "Sales go up one month and down the next.",
    find: "What the good months had that the bad months didn’t: which customers, which products, whose effort.",
    ready: "Sales by month for the last year.",
  },
  {
    quote: "Two or three customers give me most of my sales.",
    find: "Who else would buy what you already make, and the easiest way to reach them.",
    ready: "Your customer list, with what each one bought.",
  },
  {
    quote: "New customers come only by word of mouth.",
    find: "Which kind of customer is worth going after, and one way to reach them that you control.",
    ready: "Your last ten new customers, and how each one found you.",
  },
  {
    quote: "We sell well, but there is no money left.",
    find: "Where the money goes: discounts, late payments, stock, or work that never paid.",
    ready: "Rough sales, costs, and what customers owe you.",
  },
  {
    quote: "If I take a week off, things slip.",
    find: "Which decisions only you can take, and which your people could take without you.",
    ready: "A list of what your team asked you last week.",
  },
  {
    quote: "I know what to do, but I never get to it.",
    find: "What really fills your week, and the one important job to protect time for.",
    ready: "Last week’s diary, even if it is only from memory.",
  },
];

export const SIGNS = {
  eyebrow: "Your problem",
  heading: { text: "Which one", red: "keeps coming back?" },
  lead: "Tap the one that sounds like your business. You will see what we would find out.",
  /** For screen readers only. */
  legend: "Which problem keeps coming back?",
  findLabel: "What we would find out",
  findBefore: "The real cause, which is often not the one you can see.",
  readyLabel: "What you keep ready",
  readyBefore: "Rough numbers are fine.",
  readyNote: "You don’t need to prepare a presentation or clean up your accounts.",
  other: {
    before: "Is it something else? ",
    link: { label: "Write it in your own words", href: "#book" },
    after: ". One problem is enough to start.",
  },
};

export const DEAL = {
  eyebrow: "The Simple Diagnostic",
  heading: { text: "One problem. Half a day.", red: "One fixed fee." },
  payTitle: "What you pay",
  amount: FEE,
  points: [
    "One time, nothing to sign up for after",
    "Paid after our first call, before we begin",
    "The same fee for every owner",
    "We sign an NDA if you need one",
  ],
  dataCta: "fee",
  steps: [
    {
      time: "3 hours",
      title: "We work through the problem",
      text: "Online, in two or three sittings, so you don’t lose a full day. I ask, you answer, and we keep going until the cause is clear.",
    },
    {
      time: "Within a week",
      title: "You get a short written brief",
      text: "What is working, what is not, and why. In plain words, with the one thing to do first.",
    },
    {
      time: "1 hour",
      title: "We go through it together",
      text: "You question it, we agree the first step, and you know what to do on Monday.",
    },
  ],
  notYet: { text: "If your problem costs you less than my fee,", red: "you don’t need me yet." },
  bangalore: {
    text: "In Bangalore? We can do the three hours at your office. For the other programmes, see ",
    link: { label: "Pricing", href: "/programmes" },
  },
  larger: "Is your revenue above ₹20 crore? You can take the Diagnostic too, at the same fee.",
};

export const BRIEF = {
  eyebrow: "What you get in writing",
  heading: { text: "A brief you can act on,", red: "not a report you file away." },
  sheetTitle: "An example, not a real client",
  rows: [
    { label: "The problem you named", text: "“Sales go up one month and down the next.”", strong: false },
    { label: "The real cause", text: "Nobody calls old customers. Good months are the months they happen to remember you.", strong: true },
    { label: "Do this first", text: "List the 40 customers who bought last year but not this quarter. Call ten a week.", strong: true },
    { label: "What can wait", text: "The new product, the new salesman and the website.", strong: false },
    { label: "What would change my mind", text: "If most of them stopped because of price, we look at price first.", strong: false },
  ],
  points: [
    { bold: "It is yours to keep.", text: "Act on it yourself, or share it with your partner or your team.", link: null },
    { bold: "You can stop here.", text: "I won’t push you into the next step.", link: null },
    {
      bold: "What it does not include.",
      text: "Putting the fix in place. If you want me to do that with your team, see ",
      link: { label: "MSME consulting", href: "/services/msme-consulting" },
    },
  ],
  link: { label: "See a full sample report from a larger company", href: "/sample-diagnostic-report" },
};

export const STORY = {
  eyebrow: "Has it worked for others?",
  heading: { text: "One owner, one problem.", red: "A working plan for the next 90 days." },
  label: "Simple Diagnostic",
  title: "Growth is moving beyond two customers.",
  client: "Automobile components manufacturer, Bangalore",
  image: { src: "/images/stories/automobile-components-manufacturer/image.webp", alt: "Watercolour illustration of a red car" },
  columns: [
    { label: "The problem", text: "Sales flat for two years at about ₹3 crore. Two customers were carrying the whole business." },
    {
      label: "What we did",
      text: "Listed many more possible buyers, and opened a second market: spare parts, sold through distributors who pay in cash.",
    },
  ],
  now: { label: "What has changed so far", text: "New business customers are signing on. The first distributor is on board." },
  quote: "“… a much clearer direction. I will take this as a working plan for the next 90 days and start implementing it step by step.”",
  cite: "The founder, after my recommendations. Client details are confidential.",
  link: { label: "Read all client stories", href: "/client-success-stories" },
};

export const WHO = {
  portraitAlt: "Premraj Menon, small business consultant in India",
  eyebrow: "Who you will work with",
  heading: { text: "Me, not a junior team.", red: "39+ years in business, the last 10 inside MSMEs." },
  text: "I started as a Sales Trainee in 1987 and rose to Chief Operating Officer of Tata Docomo, Kerala. On the way I coached around 3,000 MSME dealers and distributors. I have seen these problems up close, in many different businesses.",
  small: "Premraj Menon. Executive programmes at IIM Bangalore and the Ross School of Business, University of Michigan. ",
  link: { label: "About me", href: "/about" },
};

export const FAQ = {
  eyebrow: "Questions",
  heading: { text: "What owners ask", red: "before they pay." },
  items: [
    {
      q: `Why pay ${FEE} when free advice is everywhere?`,
      a: "Free advice is the same for everyone who hears it. This is three hours on your business alone, with your numbers, and a written answer you keep. It is the work itself, not a call to sell you something else.",
    },
    {
      q: "How much can you really find in half a day?",
      a: "The cause of one problem, and what to do about it first. It will not tell you everything about your business, and it is not a plan for the full year. If something needs checking before you act, the brief will say so.",
    },
    {
      q: "What does a small business consultant do?",
      a: "A consultant finds what is causing a problem in your business and tells you what to do about it. With me, that starts with the one problem you name, for a fixed fee, online anywhere in India.",
    },
    {
      q: "What if you can’t help with my problem?",
      a: "I will tell you on our first call, before you pay anything. I don’t take on shop floor or plant problems, tax, accounts, loans, or Udyam and GST registration.",
    },
  ],
  allLink: { label: "See all questions", href: "/simpleworks-questions" },
};

export const BOOK: HowToStartCopy = {
  eyebrow: "How to start",
  heading: { text: "Tell me", red: "your one problem." },
  ask: "Tap the one that keeps coming back",
  message: { before: "Hi Premraj, I'm on your website's small business page. My problem: ", after: ". Can we speak?" },
  startingWords: "I am stuck on something",
  choices: [
    { label: "Sales go up and down", words: "my sales go up one month and down the next" },
    { label: "I depend on two or three customers", words: "two or three customers give me most of my sales" },
    { label: "Customers come only by word of mouth", words: "new customers come only by word of mouth" },
    { label: "We sell well, but no money is left", words: "we sell well, but there is no money left" },
    { label: "Things slip when I am away", words: "things slip when I take a week off" },
    { label: "I never get to the important work", words: "I know what to do, but I never get to it" },
    { label: "Something else", words: "it is something else" },
  ],
  steps: [
    { title: "I reply within", red: "one business day", text: "Myself, not an assistant." },
    { title: "We have a", red: "quick introductory call", text: "It is free. I tell you honestly whether I can help." },
    { title: "You decide", red: "if you want to go on", text: `You pay ${FEE} only then, and we fix the dates.` },
  ],
  dataCta: "final-cta",
};

/** Replaces BOOK.ask once a problem has been tapped in the list above. */
export const ASK_AGAIN = "You have already told me. Tap another to change it.";

export const BELOW = {
  coach: {
    text: "Want one-to-one support every month instead of a one-time answer? See ",
    link: { label: "MSME business coach", href: "/msme-business-coach" },
  },
  also: "Also read: ",
  post: {
    label: "how to build a 90-day sales plan on a small budget",
    href: "/blog/how-to-build-a-90-day-gtm-plan-a-complete-framework-for-small-business-owners-with-limited-marketing-budgets",
  },
};
