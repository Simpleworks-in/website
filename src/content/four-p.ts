// All /4p-framework copy, FAQ included, in page order (handover, 24 Dec 2026).
//
// The four Ps are Plan, Pipeline, People and Process. Priorities is not a fifth
// P: it sits over all four and is about the owner's own time. The same names are
// used in content/home.ts, content/coach.ts and content/msme.ts.
//
// Rules: no price on this page, never name the client in STORY, keep "Moving to"
// (the changes are still under way) and keep every "Example" line.
import type { HowToStartCopy } from "@/components/HowToStart";

export const HERO = {
  h1: "The Simpleworks 4P Framework",
  heading: { text: "Most businesses run on the owner.", red: "Yours can run on a plan and a team." },
  dataCta: "hero",
  image: {
    src: "/images/landing/4p-hero-team-owner-leaving.jpg",
    alt: "A team runs its own review meeting at a wall board while the business owner, smiling, leaves for home",
  },
};

export const DAY = {
  heading: { text: "What changes for you?", red: "Your day." },
  timeLabel: "Time",
  columns: ["Today", "With the Simpleworks 4P model"],
  rows: [
    ["9 am", "A customer wants a price. They wait for you.", "Your sales manager quotes, within the limit you set."],
    ["11 am", "An order is late. You call five people.", "It was on Monday’s check. Someone is already on it."],
    ["4 pm", "The new city can wait. Again.", "You are in the new city, meeting a distributor."],
    ["9 pm", "Your phone is still ringing.", "You are at dinner with your family."],
  ],
  note: "An example of what we work towards, not a client’s diary.",
  cost: { text: "If nothing changes, next year looks like this year.", red: "You will just be more tired." },
};

export const WHAT = {
  heading: { text: "What is it?", red: "Four habits for you and your team." },
  text: "The Simpleworks 4P Framework is a simple way to run a founder-led business. Plan, Pipeline, People and Process: four questions your team learns to answer, until the business stops waiting for you.",
  over: { text: "Over all four sits one more thing: ", link: { label: "your own time", href: "#time" } },
};

type Sheet = {
  title: string;
  rows: { line: string; small: string; label: string; colour: "green" | "blue" | "red" }[];
};

/** Under every example page. */
export const EXAMPLE_NOTE = "Example: a packaging maker, not a client.";

/** Under the four Ps on the coach and MSME consulting pages. */
export const OVER_ALL_FOUR = {
  text: "Over all four sits your own time: what you keep, what you hand over and what you stop. ",
  link: { label: "See how the 4P Framework works", href: "/4p-framework" },
};

export const PARTS: {
  id: string;
  name: string;
  small: string;
  question: string;
  rhythm: string;
  text: string;
  links: { label: string; href: string }[];
  sheet: Sheet;
}[] = [
  {
    id: "plan",
    name: "Plan",
    small: "Your direction",
    question: "Where should this business go?",
    rhythm: "Made once a year, reviewed every 3 months",
    text: "You have ten good ideas and money for three. We look at where you really make money, choose three or four, and stop the rest.",
    links: [
      { label: "Business strategy", href: "/services/msme-consulting" },
      { label: "Quarterly goals", href: "/services/okr-consulting" },
    ],
    sheet: {
      title: "Our plan for the year",
      rows: [
        { line: "Sell more to food companies", small: "Best margin today", label: "Do first", colour: "green" },
        { line: "Open two new cities", small: "Coimbatore, then Kochi", label: "Do next", colour: "blue" },
        { line: "Small one-time orders", small: "Busy work, no profit", label: "Stop", colour: "red" },
      ],
    },
  },
  {
    id: "pipeline",
    name: "Pipeline",
    small: "Your customers",
    question: "Where will growth come from?",
    rhythm: "Checked once a week, reviewed every month",
    text: "If two customers give you most of your orders, one phone call can spoil your year. We list who else can buy, and go to them.",
    links: [{ label: "Sales and distribution", href: "/services/gtm-consulting" }],
    sheet: {
      title: "New customers this week",
      rows: [
        { line: "Biscuit maker", small: "Food company, Hosur", label: "First order", colour: "green" },
        { line: "Packaging distributor", small: "Coimbatore", label: "Sample sent", colour: "blue" },
        { line: "Spice brand", small: "Food company, Kochi", label: "Meeting fixed", colour: "blue" },
      ],
    },
  },
  {
    id: "people",
    name: "People",
    small: "Your follow-through",
    question: "How do I get my team to deliver?",
    rhythm: "Checked once a week",
    text: "Everyone agrees in the meeting. Then nothing moves. We give every job one name, one date and one check a week.",
    links: [{ label: "Getting plans done", href: "/services/execution-consulting" }],
    sheet: {
      title: "This week’s check",
      rows: [
        { line: "Quote for the biscuit maker", small: "Sales manager, by Monday", label: "Done", colour: "green" },
        { line: "Visit the Coimbatore distributor", small: "Sales manager, by Thursday", label: "On track", colour: "blue" },
        { line: "Collect the three oldest payments", small: "Accounts head, by Friday", label: "At risk", colour: "red" },
      ],
    },
  },
  {
    id: "process",
    name: "Process",
    small: "Your way of working",
    question: "How does work move without me?",
    rhythm: "We build a system that runs without you, used every day",
    text: "Nothing is written down, so every question comes to you. We write down how the work is done and who decides what, with limits. That builds a system that runs without you.",
    links: [],
    sheet: {
      title: "Who decides a price",
      rows: [
        { line: "Standard price", small: "Sales executive", label: "No need to ask", colour: "green" },
        { line: "Discount up to 5%", small: "Sales manager", label: "No need to ask", colour: "green" },
        { line: "Discount above 5%", small: "Comes to you", label: "Ask the owner", colour: "blue" },
      ],
    },
  },
];

export const TIME: {
  heading: { text: string; red: string };
  name: string;
  text: string;
  link: { label: string; href: string };
  sheet: Sheet;
} = {
  heading: { text: "And over all four:", red: "your own time." },
  name: "Priorities",
  text: "The four Ps run the business. Priorities manage the founder. If your day stays full of other people’s work, nothing above will last. So every quarter we decide what you keep, what you hand over and what you stop.",
  link: { label: "When every decision comes to you", href: "/msme-business-coach" },
  sheet: {
    title: "The owner’s list this quarter",
    rows: [
      { line: "Meet the ten biggest customers", small: "Only you can do this", label: "Keep", colour: "green" },
      { line: "Price quotes, within a limit", small: "To the sales manager", label: "Hand over", colour: "blue" },
      { line: "Checking every small bill", small: "A weekly total is enough", label: "Stop", colour: "red" },
    ],
  },
};

export const STORY = {
  heading: { text: "Does it work?", red: "One owner is getting his day back." },
  text: "A family-run bulk chemicals business. One owner, three managers, and almost everything went through him. We worked together for 60 days.",
  before: "Before",
  numbers: [
    { title: "Regular decisions he takes himself", from: "12", toLabel: "Moving to", to: "7", note: "out of 21" },
    { title: "How full his day is", from: "120%+", toLabel: "Moving to about", to: "100%", note: "by his own count of the minutes" },
  ],
  didTitle: "What we did",
  did: [
    ["Process", "We wrote down who decides what, with a limit for each person."],
    ["People", "Six pieces of work are moving to people who had time. No one new was hired."],
    ["Priorities", "His time goes to what comes next: growing the business."],
  ],
  quote: "“I look forward to coming to work every morning, with a clear direction for me and my team.”",
  cite: "The owner",
  note: "Changes still under way. Industry and location changed to protect the client’s confidentiality.",
  link: { label: "Read all client stories", href: "/client-success-stories" },
};

export const WHO = {
  heading: { text: "Who built it?", red: "I did, from 39+ years in business." },
  text: "I started as a Sales Trainee in 1987 and rose to Chief Operating Officer of Tata Docomo, Kerala. For the last 10 years I have worked inside MSMEs. When you work with me, you work with me, not a junior team.",
  small: "Premraj Menon. ",
  link: { label: "About me", href: "/about" },
  portraitAlt: "Premraj Menon, who built the Simpleworks 4P Framework",
};

export const FAQ = {
  eyebrow: "Questions",
  heading: { text: "Five short", red: "answers." },
  items: [
    {
      q: "What do the four Ps stand for?",
      a: "Plan, Pipeline, People and Process. Plan is your direction, Pipeline is your customers, People is how your team follows through, and Process is how daily work and decisions move without you. It does not mean factory or quality systems. Priorities sits over all four: it is how you manage your own time.",
    },
    {
      q: "Do I have to do all four at once?",
      a: "No. We find the one that is holding you back and start there. The others follow when you need them, because each one leans on the rest: a plan needs customers, and customers need a team that delivers.",
    },
    {
      q: "Do you use only the 4P Framework?",
      a: "No. The four Ps show us where you are stuck. If fixing it needs another proven framework, I bring that in too. You don’t have to learn any of them. You get a clear answer and what to do next.",
    },
    {
      q: "Who does the work?",
      a: "Your team does, with me beside them. The aim is that they run it every week without me.",
    },
    {
      q: "Is it right for a business my size?",
      a: "I use it with founder-led and family businesses of ₹10–200 crore. If yours is smaller, see consulting for small business owners.",
      aHtml:
        '<p>I use it with founder-led and family businesses of ₹10–200 crore. If yours is smaller, see <a href="/services/small-business-consulting">consulting for small business owners</a>.</p>',
    },
  ],
  allLink: { label: "See all questions", href: "/simpleworks-questions" },
};

export const BOOK: HowToStartCopy = {
  eyebrow: "How to start",
  heading: { text: "Which one are", red: "you stuck on?" },
  ask: "Tap one",
  message: { before: "Hi Premraj, I read your 4P framework page. ", after: " Can we speak?" },
  startingWords: "I am not sure where I am stuck.",
  choices: [
    { label: "Plan: where to go next", words: "I am stuck on Plan: where the business should go next." },
    { label: "Pipeline: finding growth", words: "I am stuck on Pipeline: where growth will come from." },
    { label: "People: getting my team to deliver", words: "I am stuck on People: getting my team to deliver." },
    { label: "Process: work that moves without me", words: "I am stuck on Process: getting work to move without me." },
    { label: "My own time", words: "I am stuck on my own time. My day is always full." },
    { label: "I am not sure", words: "I am not sure where I am stuck." },
  ],
  steps: [
    { title: "I reply within", red: "one business day", text: "Myself, not an assistant." },
    { title: "We have a", red: "quick introductory call", text: "It is free. I tell you honestly whether I can help." },
    { title: "We start with", red: "what is stuck", text: "You know the fee and the end date before we begin." },
  ],
  dataCta: "final-cta",
};

export const MORE = {
  text: "Want to read more? ",
  // The page joins these as "one, two and three".
  links: [
    {
      label: "The longer article on the 4P Framework",
      href: "/blog/business-strategy-consulting-for-indian-msm-es-how-the-simpleworks-4-p-framework-turns-problems-into-plans",
    },
    {
      label: "how to grow your MSME",
      href: "/blog/how-to-grow-your-msme-stop-adding-start-removing-the-constraint-holding-you-back",
    },
    {
      label: "what a business turnaround looks like",
      href: "/blog/what-a-business-turnaround-actually-looks-like-an-indian-msme-case-study",
    },
  ],
};
