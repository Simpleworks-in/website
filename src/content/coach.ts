// All /msme-business-coach copy except the FAQ (lib/faqs.ts, coachFaqIds), in
// page order (handover, 23 Dec 2026). First person, "I"; buttons say
// "WhatsApp Premraj". No fee amounts in visible copy. The "I will not charge
// you" promise appears on this page only.
import { FACTS } from "../../content/facts";
import type { HowToStartCopy } from "@/components/HowToStart";
import { OVER_ALL_FOUR } from "@/content/four-p";
import { HOME_STORIES } from "@/content/home";

export const HERO = {
  h1: "MSME Business Coach in Bangalore and India",
  lines: ["One coach.", "One founder."],
  red: "Your business.",
  text: "39+ years of business experience, working beside MSME and SME owners like you. Together we decide what your business must do next. Then we get it done with your team, one step at a time.",
  bold: "No classroom. No stage. No upsell.",
  under: "One-to-one business coaching, in person in Bangalore or online across India.",
  imageAlt: "Illustration of a founder standing with arms crossed on a factory floor, with machining centres and workers behind him",
  points: ["A clear direction", "Growth moving again", "A team that delivers", "Systems that hold", "Time for what matters"],
};

export const SIGNS = {
  eyebrow: "Why you are here",
  heading: { text: "Your effort has brought you this far.", red: "Effort alone will not take you further up." },
  lead: "You know your customers, your product and your trade. But the business has grown, and now you face problems that hard work does not solve.",
  boxes: [
    { quote: "I know we must change. I am not clear what to do next.", text: "A new product, a new city, a new machine? Everyone has an opinion. You are the one who has to decide, and live with it.", label: "Direction" },
    { quote: "Sales have stopped growing.", text: "The same few customers give you most of the orders. You push harder every year, and the number hardly moves.", label: "Growth" },
    { quote: "My managers don’t take enough ownership.", text: "They bring you the problem, not the answer. If you don’t call and ask, it waits for you.", label: "Team" },
    { quote: "I have plans, but things don’t get done.", text: "Everyone agrees in the meeting. Two weeks later, you are the one asking what happened.", label: "Follow-through" },
    { quote: "Everything runs from people’s heads. Nothing is written down.", text: "One person goes on leave and the work stops. You hear about the mistake from the customer.", label: "Systems" },
    { quote: "My whole day goes in firefighting. I have no time to think.", text: "The calls start before breakfast. Your own work begins after everyone has gone home.", label: "Time" },
  ],
  callout: {
    large: "Did you say “yes, that’s me” even once?",
    text: "You don’t need to work harder. You need someone experienced to work through it with you.",
  },
  work: {
    before: "I work with founder-led and family businesses with ",
    revenue: `${FACTS.revenueRange} revenue`,
    team: "20+ people",
    after: ". Smaller than that? See ",
    link: { label: "small business consulting", href: "/services/small-business-consulting" },
  },
};

export const WHO = {
  eyebrow: "Who I am",
  heading: { text: "39+ years in business.", red: "The last 10 inside MSMEs like yours." },
  portraitAlt: "Premraj Menon, MSME business coach in Bangalore",
  name: "Premraj Menon",
  role: "MSME Business Coach, Simpleworks Consulting",
  rows: [
    { figure: "10 yrs", title: "I know how an MSME runs", text: "I co-founded Viworks Ventures, then ran growth and strategy on the management team at Neoffice. I know what it is like when money, time and people are short." },
    { figure: "Around 3,000", title: "I have coached owners like you", text: "MSME dealers and distributors I coached on business performance over three decades. Many of them were family businesses." },
    { figure: "30 yrs", title: "I know how large companies stay on track", text: "From Sales Trainee in 1987 to Chief Operating Officer of Tata Docomo’s Kerala Circle, with full P&L. Before that: Usha International, MRF, Apollo Tyres, BPL Mobile and Bharti Airtel." },
  ],
  vow: "I bring the discipline of a large company to a business your size, ",
  vowBold: "in plain words your team can use.",
  credentials: "Credentials from IIM Bangalore and the Ross School of Business, University of Michigan.",
  links: [
    { label: "About Premraj", href: "/about" },
    { label: "How to choose the right MSME business coach", href: "/blog/how-to-choose-the-right-msme-business-coach-in-india" },
  ],
};

export const STORY = {
  eyebrow: "Founders I have worked with",
  heading: HOME_STORIES.heading,
  // Same stories as the homepage, told in the first person.
  stories: {
    ...HOME_STORIES,
    labels: { ...HOME_STORIES.labels, did: "What we did together" },
    automobile: { ...HOME_STORIES.automobile, cite: "The founder, after my recommendations" },
    chemical: { ...HOME_STORIES.chemical, cite: "The founder, after acting on my advice" },
  },
  shorter: "Both founders worked with me on shorter engagements, not a full year.",
  link: { label: "Read client success stories", href: "/client-success-stories" },
  trust: HOME_STORIES.trust,
};

export const ROADMAP = {
  eyebrow: "The roadmap",
  heading: { text: "Here is how we find what to do next.", red: "Four questions, answered for your business." },
  lead: "Your problems may look like six different things. They usually come down to one of four questions. We find yours, and start there.",
  titleBefore: "The Simpleworks ",
  titleLink: { label: "4P framework", href: "/4p-framework" },
  workOut: "What we work out",
  said: "If you said",
  columns: [
    { heading: "Plan", question: "Where should this business go?", work: "Three or four priorities for the year, chosen from where you really make money.", said: "“I am not clear what to do next.”", links: [{ label: "Business strategy", href: "/services/msme-consulting" }, { label: "Quarterly goals", href: "/services/okr-consulting" }] },
    { heading: "Pipeline", question: "Where will growth come from?", work: "The right customers, products and channels, beyond the few you depend on.", said: "“Sales have stopped growing.”", links: [{ label: "Go-to-market", href: "/services/gtm-consulting" }] },
    { heading: "People", question: "How do I get my team to deliver?", work: "An owner and a date for every task, and a check every week.", said: "“My managers don’t take ownership.” “Things don’t get done.”", links: [{ label: "Execution", href: "/services/execution-consulting" }] },
    { heading: "Process", question: "How does work move without me?", work: "How the work is done and who decides what, written down with limits.", said: "“Nothing is written down.” “My whole day goes in firefighting.”", links: [] },
  ],
  over: OVER_ALL_FOUR,
};

export const BESIDE = {
  eyebrow: "Been to a group programme?",
  heading: { text: "Anyone can download a framework.", red: "I help you make it work in your business." },
  classroom: "In a classroom",
  withMe: "With me",
  columns: ["In a classroom", "One to one with me"],
  rows: [
    ["What you get", "A set of frameworks, the same for everyone", "The one you need now, worked out with your numbers"],
    ["Who is there", "A hall full of owners, one person on stage", "You and me, and your team when we need them"],
    ["Back at your desk", "You work out how to use it, alone", "I help you put it to work, and check what moved"],
    ["What comes next", "An offer to join the next programme", "The next step in your business"],
  ],
};

export const YEAR = {
  eyebrow: "Not a quick fix",
  heading: { text: "What a year together", red: "looks like." },
  lead: "One question leads at a time, so you never face all four at once. Here is how the year could run if yours is Plan.",
  title: "Your year: an example plan",
  headers: ["When", "The question that leads", "What we do together", "What we aim to have in place"],
  rows: [
    { when: "Months 1 to 3", lead: "Plan", question: "Where should this business go?", work: "Look at your customers, products and margins. Decide what to push and what to stop.", aim: "Three or four priorities you and your team agree on" },
    { when: "Months 4 to 6", lead: "Pipeline", question: "Where will growth come from?", work: "List new buyers, open another route to market, and start selling to them.", aim: "New customers in the pipeline, beyond the usual few" },
    { when: "Months 7 to 9", lead: "People", question: "How do I get my team to deliver?", work: "Name an owner and a date for every task. Review it weekly.", aim: "Managers who run the weekly review themselves" },
    { when: "Months 10 to 12", lead: "Process", question: "How does work move without me?", work: "Write down how the work gets done and who decides what. Move the decisions your team can now take off your desk.", aim: "More of your week for growing the business, and less need for me" },
  ],
  tabs: ["Year plan", "This quarter", "Weekly review"],
  note: "An example, not a client’s plan. If you are stuck on another question, the year starts there.",
  large: "Most of this work takes a year.",
  largeRed: "You commit to three months at a time.",
};

export const WAYS = {
  eyebrow: "How we meet",
  heading: { text: "Two ways to work with me.", red: "Always one to one." },
  programmes: [
    { where: "In person, in Bangalore", name: "Simple Counsel", text: "I come to your office and spend the day with you and your team.", large: "Two days a month", under: "at your office", ticks: ["WhatsApp me between visits", "A leadership review every quarter", "Three-month minimum, paid at the end of each month"] },
    { where: "Online, anywhere in India", name: "Simple Advisory", text: "For owners outside Bangalore. We meet online and work through what is next.", large: "Two sessions a month", under: "90 minutes each", ticks: ["One to one, always with me", "We check what got done since last time", "Three-month minimum, paid at the end of each month"] },
  ],
  promise: {
    small: "My promise",
    large: { text: "If the first month is not worth your money,", red: "I will not charge you for it." },
    text: "You pay at the end of the month, after you have seen the work. Never in advance. If it is not for you, you can stop there, and we part as friends.",
  },
  fee: "The fee is fixed and agreed before we start. ",
  pricing: { label: "See Pricing", href: "/programmes" },
};

export const FAQ = {
  eyebrow: "Questions",
  heading: { text: "What owners ask before", red: "the first call." },
  allLink: { label: "See all questions", href: "/simpleworks-questions" },
};

export const BOOK: HowToStartCopy = {
  eyebrow: "How to start",
  heading: { text: "What are you", red: "stuck on?" },
  ask: "Tap the one that sounds like you",
  message: { before: "Hi Premraj, I'm on your website's business coach page. I need help because ", after: ". Can we speak?" },
  startingWords: "something is stuck",
  choices: [
    { label: "I am not clear what to do next", words: "I am not clear what to do next" },
    { label: "Sales have stopped growing", words: "sales have stopped growing" },
    { label: "Managers don’t take ownership", words: "my managers don’t take ownership" },
    { label: "Things don’t get done", words: "things don’t get done" },
    { label: "Nothing is written down", words: "nothing is written down" },
    { label: "My day goes in firefighting", words: "my whole day goes in firefighting" },
    { label: "I am not sure", words: "something is stuck, and I am not sure what" },
  ],
  steps: [
    { title: "I reply within", red: "one business day", text: "Myself, not an assistant." },
    { title: "We have a", red: "quick introductory call", text: "I tell you honestly what I see, and whether I can help." },
    { title: "You choose", red: "Counsel or Advisory", text: "You know the fee before we begin, and pay at the end of the month." },
  ],
  dataCta: "final-cta",
};

export const BLOG = {
  eyebrow: "From the blog",
  heading: { text: "Still deciding?", red: "Read these first." },
  cards: [
    { line: "Is a coach what I need?", title: "Business Coach vs Consultant: What Indian MSMEs Actually Need", text: "The difference between coaching and consulting, and why most founders need some of both.", href: "/blog/business-coach-vs-consultant-what-indian-msm-es-actually-need" },
    { line: "What will a coach do?", title: "What Does an MSME Business Coach Actually Do?", text: "What a coach does, what they do not do, and how it differs from training.", href: "/blog/what-does-an-msme-business-coach-actually-do" },
    { line: "Everything waits for me", title: "How to Make Your Business Run Without the Owner", text: "Owners hand over tasks but keep the decisions. The business runs without you only when the decisions move too.", href: "/blog/how-to-make-your-business-run-without-the-owner" },
  ],
  also: {
    before: "Also read: ",
    first: { label: "the difference between a business coach and a mentor", href: "/blog/the-difference-between-business-coach-and-mentor-isn-t-skill-it-s-stage" },
    second: { label: "four fixes for MSME and small business owners", href: "/blog/business-coach-for-msme-and-small-business-owners-4-fixes" },
  },
  all: { label: "See all posts", href: "/blog" },
};
