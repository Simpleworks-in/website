// All /services/family-business-consulting copy, FAQ included, in page order
// (handover, 24 Dec 2026). The reader is a father over 50: short, larger text,
// first person "I", and no prices anywhere on the page.
//
// Rules: never name the client in STORY, or his town. Shares, wills and tax
// are for the family's CA and lawyer.
import type { HowToStartCopy } from "@/components/HowToStart";
import { FACTS } from "../../content/facts";

export const HERO = {
  h1: "Family business consultant for succession and the next generation",
  heading: { text: "You built this business.", red: "Now prepare your children to lead it right." },
  text: "You need someone neutral and well experienced. I bring 39+ years in business, and I work with you, your son or daughter, and your team.",
  dataCta: "hero",
  under: "In person in Bangalore. Online across India.",
  imageAlt: "Illustration of a son and daughter leading the team in the family factory while their father looks on, smiling, on his way out",
};

export const SIGNS = {
  eyebrow: "Does this sound like you?",
  heading: { text: "You know how to run it.", red: "Handing it over is new." },
  quotes: [
    "He is educated. But he does not know our business yet.",
    "He wants to change everything. I want to go slowly.",
    "I want time for other things. But everyone still comes to me.",
    "My old managers are not sure where they stand now.",
  ],
};

export const LADDER = {
  eyebrow: "Our model for the handover",
  heading: { text: "The Simpleworks twin ladder.", red: "He steps up as you step back." },
  lead: "Two ladders, side by side. Each time your son or daughter goes up one rung, you come down one. Your team always knows whom to follow.",
  rung: "Rung",
  columns: {
    child: { label: "Your son or daughter", arrow: "↑", small: "steps up" },
    you: { label: "You", arrow: "↓", small: "step back" },
    team: { label: "Your team", arrow: "", small: "supports both" },
  },
  rows: [
    { name: "Learn", child: "Works in every department", you: "Give him a proper role, not just a title", team: "Department heads teach him the work" },
    { name: "Run one department", child: "Takes its daily decisions", you: "Stop overruling him in front of staff", team: "Goes to him first, not to you" },
    { name: "Customers and money", child: "Meets key customers, suppliers and the bank", you: "Introduce him, then step back", team: "Knows in writing who decides what" },
    { name: "Lead", child: "Plans next year and presents it", you: "Move to an advisory role and help with new projects", team: "Reports to him every week" },
  ],
  after: [
    { text: "The next rung starts", bold: "only when the last one is working." },
    { text: "Then your time is yours.", bold: "For your passion, or for giving back to society." },
  ],
};

export const STORY = {
  eyebrow: "A family I worked with",
  heading: { text: "The son had joined.", red: "Everything still came to the father." },
  caption: "Family-run chemical manufacturer",
  columns: [
    { label: "The problem", text: "The son had no clear role. The father’s day was overfull." },
    { label: "What we did together", text: "We wrote down who decides what. The son climbed the first rungs of the twin ladder, learning from each department head." },
  ],
  nowLabel: "What has changed so far",
  now: [
    { strong: "The son leads one department", rest: "" },
    { strong: "12 to 7", rest: " regular decisions the father takes himself" },
  ],
  note: "Changes still under way. Some details changed to protect the client’s confidentiality.",
};

export const WHO = {
  eyebrow: "Who I am",
  heading: { text: "I don’t take your side or his.", red: "I take the side of the business." },
  portraitAlt: "Premraj Menon, family business consultant in Bangalore",
  name: "Premraj Menon",
  role: "39+ years in business",
  rows: [
    { figure: "Around 3,000", line: "MSME dealers and distributors coached. Many were family businesses, and owners often asked me to help settle their children in." },
    { figure: "10 yrs", line: "inside MSMEs, as co-founder and on the management team." },
    { figure: "30 yrs", line: "in large companies, from Sales Trainee to Chief Operating Officer." },
  ],
  link: { label: "About Premraj", href: "/about" },
};

export const FAQ = {
  eyebrow: "Questions",
  heading: { text: "Before you", red: "write to me." },
  items: [
    {
      q: "What does a family business consultant do?",
      a: "I help the owner and the next generation agree who does what, who decides what, and when each decision moves across. This is the business side of family business succession planning.",
    },
    {
      q: "Do you advise on shares, wills or dividing the business?",
      a: "No. That is for your CA and lawyer. I work alongside them.",
    },
    {
      q: "What if my managers don’t accept him?",
      a: "They usually worry about their own place. So we give them a part from the first day: they teach him, and their own roles are written down too.",
    },
    {
      q: "When should we start?",
      a: "Before he joins, if you can. If he has already joined, start now.",
    },
  ],
  allLink: { label: "See all questions", href: "/simpleworks-questions" },
};

export const BOOK: HowToStartCopy = {
  eyebrow: "How to start",
  heading: { text: "Where are you", red: "today?" },
  ask: "Tap the one closest to you",
  message: { before: "Hi Premraj, I'm on your website's family business page. ", after: ". Can we speak?" },
  startingWords: "My next generation is joining the business",
  choices: [
    { label: "My son wants to join", words: "My son wants to join the business" },
    { label: "My daughter wants to join", words: "My daughter wants to join the business" },
    { label: "Already joined, no clear role", words: "My son or daughter has joined, but has no clear role" },
    { label: "My team is resisting", words: "My team is not accepting the next generation" },
    { label: "I want to step back", words: "I want to step back from daily work and move to an advisory role" },
    { label: "I am not sure", words: "I need help with the next generation, but I am not sure where to begin" },
  ],
  steps: [
    { title: "I reply within", red: "one business day", text: "Myself, not an assistant." },
    { title: "We have a", red: "quick introductory call", text: "Come alone, or bring your son or daughter." },
    { title: "You decide", red: "if you want", rest: "to go on", text: "What you tell me stays private." },
  ],
  dataCta: "final-cta",
};

export const BELOW = {
  fit: `I work with family businesses with ${FACTS.revenueRange} in revenue. Is your son or daughter starting something new instead? See `,
  startup: { label: "startup mentor", href: "/startup-mentor-bengaluru" },
  also: "Also read: ",
  posts: [
    {
      label: "5 hard questions before the next generation takes over",
      href: "/blog/is-your-family-business-ready-for-the-next-generation-5-hard-questions-every-owner-must-answer",
      after: ", ",
    },
    {
      label: "how to prepare a second generation leader to take over",
      href: "/blog/how-do-you-prepare-a-second-generation-leader-to-take-over-a-family-business-a-practical-succession-plan",
      after: " and ",
    },
    {
      label: "why family MSMEs must separate ownership from management",
      href: "/blog/why-family-msm-es-must-separate-ownership-from-management-to-scale",
      after: ".",
    },
  ],
};
