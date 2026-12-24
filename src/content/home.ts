// All homepage copy, in page order. page.tsx imports this and holds layout only.
// FAQ text is not here: it lives in src/lib/faqs.ts (see homeFaqIds), shared
// with /programmes. Prices come from src/lib/programmes.ts.
//
// Rules: "Bangalore" in visible copy ("Bengaluru" only in the postal address
// and JSON-LD). "Premraj Menon" / "Premraj", never "Prem".

import { price } from "@/lib/programmes";
import type { HowToStartCopy } from "@/components/HowToStart";
import { FACTS } from "../../content/facts";

export type RedHeading = { text: string; red: string };
export type TextLink = { label: string; href: string };

export const HERO = {
  eyebrow: "Business Growth Consultant · Bangalore & India",
  heading: {
    text: "Your business should grow.",
    red: "But it shouldn’t depend on you for everything.",
  },
  subhead:
    "At Simpleworks Consulting, we work with SME and MSME owners and family businesses in Bangalore and across India to get growth moving again, build teams that take ownership, and run a business that doesn’t depend on the owner for everything.",
  body: "I work alongside you, from the first conversation to the weekly review, so you move from firefighting to focused growth.",
  cta: { dataCta: "hero" },
  points: [
    "Sales growing again",
    "More time for you",
    "Managers who take ownership",
    "Work that gets finished",
    "Better systems",
  ],
  imageAlt: "MSME owner reviewing business growth with Simpleworks Consulting, Bangalore",
};

// The homepage's own "Is this you?". HELP below is now used by /services only.
export const HOME_HELP = {
  id: "help",
  eyebrow: "Is this you?",
  heading: { text: "Are you here because you are facing", red: "one of these business problems?" },
  problems: [
    { quote: "Revenue has stopped growing despite everyone’s efforts.", line: "The business has stopped growing" },
    { quote: "I have ideas for growth but struggle to turn them into action.", line: "The business lacks direction" },
    { quote: "I am involved in almost every important decision.", line: "The founder has become the bottleneck" },
    { quote: "My managers don’t take enough ownership.", line: "The team is not taking ownership" },
    { quote: "Everything runs from people’s heads. Nothing is written down.", line: "The business runs on people, not systems" },
    { quote: "I come to know of problems only when it is too late.", line: "No system to catch them early" },
  ],
  say: {
    small: "Said yes to even one?",
    large: { text: "Your business can grow again,", red: "without everything depending on you." },
    text: "Tell Premraj the one that hurts most. He will tell you honestly what he sees, and whether he can help.",
    dataCta: "recognise",
  },
  work: {
    before: "We work with established businesses: ",
    revenue: `${FACTS.revenueRange} revenue`,
    team: "20+ people",
    after: ", founder-led, family-run or professionally managed. See how I help with ",
    links: [
      { label: "family business consulting", href: "/services/family-business-consulting" },
      { label: "small business consulting", href: "/services/small-business-consulting" },
    ],
  },
};

export const SOLVE = {
  id: "solve",
  eyebrow: "How I solve it",
  heading: { text: "I help you solve it in a structured way,", red: "with my 39+ years of business experience." },
  lead: "Three steps, in this order. I work through them with you and your team.",
  fix: {
    label: "Step 1",
    title: "Fix the one place where growth is stuck",
    textBefore: "It is usually one of four. I call this the Simpleworks ",
    link: { label: "4P framework", href: "/4p-framework" },
    textAfter: ".",
    youGet: "You get",
    columns: [
      { heading: "Plan", ask: "Where do growth and profit come from?", get: "A clear list of where growth and profit really come from.", links: [{ label: "Business strategy", href: "/services/msme-consulting" }, { label: "Quarterly goals", href: "/services/okr-consulting" }] },
      { heading: "Pipeline", ask: "Who else can buy from us?", get: "New customers beyond the few you depend on.", links: [{ label: "Go-to-market", href: "/services/gtm-consulting" }] },
      { heading: "People", ask: "Who does what, by when?", get: "Decisions that move without you chasing them.", links: [{ label: "Execution", href: "/services/execution-consulting" }] },
      { heading: "Process", ask: "How does work move without me?", get: "A system that runs without you, written down.", links: [] },
    ],
  },
  time: {
    label: "Step 2",
    title: "Get your time back",
    text: "The fix will not hold while every decision still waits for you. So I help you free your day for it.",
    columns: [
      { heading: "Keep", text: "What only you can do. You do it first." },
      { heading: "Hand over", text: "What your team can do, with limits written down." },
      { heading: "Stop", text: "What nobody needs to do any more." },
    ],
  },
  review: {
    id: "review",
    label: "Step 3",
    title: "Check every week that it got done",
    text: "One owner, one date and one check for every priority. I stay alongside until your team runs it without me.",
    tracker: {
      title: "Weekly review tracker: week 2, January",
      headers: ["Priority", "Owner", "Due", "Status", "Progress", "Next step"],
      rows: [
        { priority: "Write down who decides what, with limits", owner: "Owner", due: "8 Jan", status: "done", progress: 100, next: "In use by all managers" },
        { priority: "Weekly cash and collections review", owner: "Accounts Head", due: "12 Jan", status: "risk", progress: 40, next: "Call the five largest overdue customers" },
        { priority: "Open two new distributors in the north cluster", owner: "Sales Manager", due: "15 Jan", status: "on", progress: 60, next: "Second distributor meeting" },
        { priority: "Price card with a floor for B2B quotes", owner: "Sales Manager", due: "22 Jan", status: "on", progress: 50, next: "Owner to approve the floor price" },
        { priority: "Move order follow-up off the owner’s desk", owner: "Ops Manager", due: "29 Jan", status: "on", progress: 30, next: "Hand over the open order list" },
      ],
      statuses: { done: "Done", risk: "At risk", on: "On track" },
      tabs: ["Week 1", "Week 2", "Week 3", "Week 4"],
      currentTab: "Week 2",
    },
    note: "Illustrative example of a weekly review board, not a client’s.",
  },
} as const;

// The homepage's client stories. STORIES below still serves the service pages.
export const HOME_STORIES = {
  id: "stories",
  eyebrow: "Does it work?",
  heading: { text: "Two founders were stuck.", red: "Here is what changed." },
  labels: { problem: "The problem", did: "What we did", now: "What has changed so far" },
  automobile: {
    caption: "Automobile components, Bangalore",
    title: "Growth is moving beyond two customers.",
    problem: "Revenue was flat for two years. Two customers took most of the output, so every price talk and late payment hit hard.",
    did: "Rebuilt the go-to-market plan, listed far more potential buyers, and opened the aftermarket through distributors.",
    now: [
      { strong: "New B2B customers", rest: " are signing on" },
      { strong: "First aftermarket distributor", rest: " is on board" },
    ],
    quote: "“… a much clearer direction. I will take this as a working plan for the next 90 days and start implementing it step by step.”",
    cite: "The founder, after Premraj’s recommendations",
    note: "Client details are confidential.",
  },
  chemical: {
    caption: "Bulk chemicals, Salem",
    title: "The founder is getting his day back.",
    problem: "Almost everything ran through the founder. Nothing about who owns what was written down.",
    did: "Mapped the work of a team of 14, wrote down who decides what, and recommended six moves of work to people who had time.",
    now: [
      { from: "12", to: "7", label: "regular decisions he takes himself" },
      { from: "120%+", to: "about 100%", label: "how full his day is" },
    ],
    nowNote: "No one new was hired.",
    quote: "“I look forward to coming to work every morning, with a clear direction for me and my team.”",
    cite: "The founder, after acting on Premraj’s advice",
    note: "Changes still under way. Industry and location changed to protect the client’s confidentiality.",
  },
  link: { label: "Read more client stories", href: "/client-success-stories" },
  trust: "“Your numbers stay private: I will sign an NDA before you share them.” — Premraj Menon",
};

export const HOME_BLOG = {
  id: "blog",
  eyebrow: "From the blog",
  heading: { text: "Read how Premraj thinks", red: "about your problem." },
  read: "Read",
  // Title and date come from the post itself, looked up by slug.
  cards: [
    { slug: "my-msme-business-not-growing-4-plateaus-at-rs-10-50-crores", line: "My growth has stopped", text: "Four plateaus look the same on the revenue line. Know which one you are on before you pay for a fix." },
    { slug: "how-to-make-your-business-run-without-the-owner", line: "Everything waits for me", text: "Owners hand over tasks but keep the decisions. The business runs without you only when the decisions move too." },
    { slug: "build-a-second-line-of-leadership-in-your-bangalore-msme", line: "My managers do not own it", text: "Give two or three people a result to own, not a title. Then review them differently." },
  ],
  allLink: { label: "See all posts", href: "/blog" },
};

export const START: HowToStartCopy = {
  eyebrow: "How to start",
  heading: { text: "What is holding", red: "your business back?" },
  ask: "Tap the one that hurts most",
  message: { before: "Hi Premraj, I'm on your website's home page. I need help because ", after: ". Can we speak?" },
  startingWords: "something is stuck",
  choices: [
    { label: "Growth has stopped", words: "our growth has stopped" },
    { label: "Ideas don’t turn into action", words: "our ideas don’t turn into action" },
    { label: "Everything comes to me", words: "every decision comes to me" },
    { label: "My team doesn’t take ownership", words: "my team doesn’t take ownership" },
    { label: "Nothing is written down", words: "nothing is written down" },
    { label: "I hear of problems too late", words: "I hear of problems too late" },
    { label: "I am not sure", words: "something is stuck, and I am not sure what" },
  ],
  steps: [
    { title: "I reply within", red: "one business day", text: "Myself, not an assistant." },
    { title: "We have a", red: "quick introductory call", text: "It is free. I tell you honestly what I see, and whether I can help." },
    { title: "We agree", red: "what to fix first", text: "Scope and end date are clear before we begin." },
  ],
  dataCta: "final-cta",
};

export const START_FORM = {
  before: "Prefer a form? ",
  link: { label: "Fill in a short one", href: "/contact" },
  after: `. I work with founder-led and family businesses with ${FACTS.revenueRange} in revenue.`,
};

// "Is this you?" replaced "Sound familiar?" and "What we do" (v3, Nov 2026).
// The owner's problem in his own words, then what changes, then the service.
export const HELP = {
  id: "help", // the header's "How we help" link target
  eyebrow: "Is this you?",
  heading: { text: "Is your business facing any of these", red: "business problems?" },
  lead: "If two or more of these describe your week, the problem is rarely effort. It is usually the way the business is set up to grow.",
  columns: { problem: "Your problem", help: "How Simpleworks can help you" },
  rows: [
    {
      label: "The business has stopped growing",
      problem: "Revenue has stopped growing despite everyone’s efforts.",
      promise: "Find where your next growth will come from, and the first steps to get there.",
      link: { label: "Sales & Distribution Growth", href: "/services/gtm-consulting" },
    },
    {
      label: "The founder has become the bottleneck",
      problem: "I am involved in almost every important decision.",
      promise: "Decisions that don’t need you stop landing on your desk.",
      link: { label: "Founder Effectiveness & Strategic Advisory", href: "/msme-business-coach" },
    },
    {
      label: "The team is not taking ownership",
      problem: "My managers don’t take enough ownership.",
      promise: "Each manager knows what they own, and someone checks every week that it got done.",
      link: { label: "Team Accountability & Execution", href: "/services/execution-consulting" },
    },
    {
      label: "The business lacks direction",
      problem: "I have ideas for growth but struggle to turn them into action.",
      promise: "Three or four priorities everyone knows, and a plan to finish them, month by month.",
      // Was /services; the hub now shows these rows itself, so a link there
      // would be circular (24 Nov 2026).
      link: { label: "Business Direction & Growth", href: "/services/msme-consulting" },
    },
    {
      label: "The business runs on people, not systems",
      problem: "Everything runs from people’s heads. Nothing is written down.",
      promise: "Simple processes your team follows every day, with each task in the right hands.",
      // Until a "Business Processes & Systems" page exists.
      link: { label: "Business Processes & Systems", href: "/services/execution-consulting" },
    },
  ] satisfies {
    label: string;
    problem: string;
    promise: string;
    link: TextLink;
  }[],
  quoteLead:
    "I have seen my business partners face these challenges across India, in large companies and in MSMEs.",
  quoteBody: "Today I help owners find what is holding their growth back, and fix it with their team.",
  quoteBy: "Premraj Menon",
  cta: {
    label: "Sound familiar? Tell Premraj which one",
    dataCta: "recognise",
    whatsappText: "Hi Premraj, I saw the list on your website. The one that sounds like my business is: ",
  },
};

export const WHY = {
  id: "who",
  eyebrow: "Who will help you",
  heading: { text: "30 years in large companies.", red: "10 years inside MSMEs like yours." },
  portraitAlt: "Premraj Menon, business growth consultant, Bangalore",
  h3: "Premraj Menon, Business Growth Consultant and MSME Business Coach",
  proof: [
    {
      figure: "30 yrs",
      text: "Corporate India, from Sales Trainee in 1987 to COO of Tata Docomo’s Kerala Circle, via Usha International, MRF, Apollo Tyres, BPL Mobile and Bharti Airtel. The C-suite view of strategy, P&L and execution.",
    },
    {
      figure: "Around 3,000",
      text: "MSME dealers and distributors coached on business performance across three decades",
    },
    {
      figure: "10 yrs",
      text: "Managing MSMEs: co-founded Viworks Ventures (2016–2019), then ran growth and strategy on the management team at Neoffice from September 2019",
    },
  ],
  credentials:
    "Credentials from IIM Bangalore and the Ross School of Business, University of Michigan.",
  links: [
    { label: "About Premraj", href: "/about" },
    {
      label: "How to choose an MSME business coach",
      href: "/blog/how-to-choose-the-right-msme-business-coach-in-india",
    },
    { label: "Read about one-to-one MSME coaching", href: "/msme-business-coach" },
  ] satisfies TextLink[],
  cta: { dataCta: "why" },
};

export type StoryRow = { label: string; text: string; emphasis?: boolean };
export type HomeStory = {
  caption: string;
  title: string;
  note: string;
  // Optional: a story without an approved illustration renders text only.
  image?: { src: string; alt: string; width: number; height: number };
  rows: StoryRow[];
  link?: TextLink;
};

// Anonymous clients: no client, founder, product or customer name anywhere
// here (copy, image file names or alt text). Add a third story by appending
// to `items`; the layout needs no change.
export const STORIES = {
  eyebrow: "Client story",
  heading: { text: "What changed for", red: "two manufacturers." },
  items: [
    {
      caption: "Automobile components manufacturer · Bangalore · Simple Diagnostic",
      title: "Flat for two years, two clients carrying the business.",
      note: "Client details are confidential.",
      // Same file as this case on /client-success-stories.
      image: {
        src: "/images/stories/automobile-components-manufacturer/image.webp",
        alt: "Watercolour illustration of a red car",
        width: 475,
        height: 360,
      },
      rows: [
        {
          label: "The problem",
          text: "A founder-run business with revenue flat for two years. Two anchor customers took most of the output, so every price talk and every late payment hit hard.",
        },
        {
          label: "What we did",
          text: "Rebuilt the go-to-market plan and mapped a far wider list of potential buyers. Opened the aftermarket through Bangalore distributors on cash-and-carry, to ease cash flow. Registered on Udyam, so B2B buyers come under the MSMED Act’s 45-day payment rule.",
        },
        {
          label: "What’s changed so far",
          text: "New B2B customers are signing on beyond the two anchors, and the first aftermarket distributor is on board.",
          emphasis: true,
        },
      ],
      link: { label: "Read more client stories", href: "/client-success-stories" },
    },
    {
      caption: "Bulk chemical manufacturer · Salem · Simple Reset, 60 days",
      title: "The owner’s day was over 120% full. Most decisions ran through him.",
      // Must ship with this story.
      note: "Industry and location changed to protect the client’s confidentiality.",
      image: {
        src: "/images/stories/bulk-chemical-manufacturer.webp",
        alt: "Watercolour illustration of chemical storage tanks and drums",
        width: 1200,
        height: 670,
      },
      rows: [
        {
          label: "The problem",
          text: "A family-run business with one owner and three managers, where almost everything still ran through the owner. By the owner’s own count of the minutes, his day was over 120% full, and he took 12 of the 21 regular decisions. Nothing about who owns what was written down.",
        },
        {
          label: "What we did",
          text: "Mapped the work task by task across a team of 14, using the owner’s own minutes. Wrote down who decides what, with limits for each person. Recommended six moves of work to people who had time, and one owner for the customer after the order.",
        },
        {
          // 20% a quarter is the owner's goal, not a result: keep "focused on…
          // growing" until Premraj supplies actual figures.
          label: "What’s changed so far",
          text: "The six moves are bringing the owner’s day from over 120% to about 100%, and the decisions he takes himself from 12 to 7, without hiring anyone. With time back for the business, he is now focused on what comes next: growing revenue by 20% every quarter.",
          emphasis: true,
        },
      ],
    },
  ] satisfies HomeStory[],
  trust:
    "In Bangalore I come to your business in person; across India we work online. Your numbers stay private: I will sign an NDA before you share them.",
  trustBy: "Premraj Menon",
};

export const PROGRAMMES = {
  eyebrow: "How to start",
  heading: { text: "Fixed-fee programmes.", red: "Clear end points." },
  intro:
    "Every engagement starts with a quick, free introductory call to understand your business and your challenge. If we think we can help you, and you agree, you choose the format, and you know the fee and the end date before we begin.",
  cards: [
    {
      name: "Diagnostic",
      forWho: "For an owner who wants clarity on one pressing business problem.",
      mode: "In person or online",
      price: price("diagnostic"),
      note: "One time · paid before we begin",
      desc: "One problem you name, worked through in a three-hour working session, then a one-hour walkthrough of what to do next.",
      link: { label: "Simple Diagnostic details", href: "/services/small-business-consulting" },
    },
    {
      name: "Reset",
      forWho: "For a business that needs someone on site, fixing one part of it with your team.",
      mode: "In person · Bangalore",
      price: price("reset30"),
      note: `30 days · ${price("reset60")} for 60 days`,
      desc: "A focused reset of the part of the business that is holding growth back, with one on-site visit a week.",
      link: { label: "Simple Reset details", href: "/programmes#simple-reset" },
    },
    {
      name: "Counsel",
      forWho: "For owners seeking regular strategic guidance and leadership support.",
      mode: "In person · Bangalore",
      price: price("counsel"),
      note: "Per month · three-month minimum",
      desc: "Two days a month at your office, WhatsApp access in between, and a quarterly leadership review.",
      link: { label: "Simple Counsel details", href: "/programmes#simple-counsel" },
    },
    {
      name: "Advisory",
      forWho: "For owners who want a senior advisor to think with, and someone to check it gets done.",
      mode: "Online · anywhere in India",
      price: price("advisory"),
      note: "Per month · three-month minimum",
      desc: "Two 90-minute sessions a month with Premraj. You can start here directly, without a Diagnostic first.",
      link: { label: "Simple Advisory details", href: "/programmes#simple-advisory" },
    },
  ],
  cta: {
    label: "Let’s have a free introductory call",
    dataCta: "programmes",
    whatsappText: "Hi Premraj, I’d like a free introductory call about my business.",
  },
  customText: "Need something different? Custom engagements get a fixed written quote.",
  compareLink: { label: "Compare all programmes", href: "/programmes" },
};

export const FAQ_SECTION = {
  eyebrow: "Questions",
  heading: { text: "What owners ask before", red: "the first call." },
  allLink: { label: "See all questions", href: "/simpleworks-questions" },
};
