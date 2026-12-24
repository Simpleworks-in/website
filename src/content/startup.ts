// All /startup-mentor-bengaluru copy except the FAQ (lib/faqs.ts, startupFaqIds),
// in page order (handover, 24 Dec 2026). For sons and daughters of business
// owners starting something of their own. First person, "I".
//
// Rules: never name the client in STORY, and never describe him as coming from
// a business family. Premraj did not found or co-found Neoffice.
import type { HowToStartCopy } from "@/components/HowToStart";

export const HERO = {
  h1: "Startup Mentor in Bangalore and India",
  heading: { text: "Your father built his business.", red: "Now you want to build yours." },
  text: "Let’s find out if the idea is worth his money and your next five years. If it is, we build it together, one step at a time.",
  dataCta: "startup-hero",
  under: "One-to-one mentoring, in person in Bengaluru or online across India.",
  points: ["A new product", "A new brand", "A distribution business", "A dealership or franchise", "A service business"],
  imageAlt: "Illustration of a father and son in the family warehouse, the son holding a box with his new product",
};

export const SIGNS = {
  eyebrow: "Does this sound like you?",
  heading: { text: "You have the support.", red: "Now you need a clear plan." },
  boxes: [
    { quote: "I have four or five ideas. I don’t know which one to pick.", text: "Each one sounds good at night. By morning you can see the problems in all of them.", label: "The idea" },
    { quote: "I don’t want to lose my father’s money while I learn.", text: "He has said yes. You can see he is also a little worried.", label: "The money" },
    { quote: "Everyone at home has an opinion.", text: "They mean well. But nobody is looking at the numbers without taking a side.", label: "The advice" },
    { quote: "I know the product. I don’t know how to sell it.", text: "Shops, dealers, online or direct? Choose the wrong one and a year goes by.", label: "The first step" },
  ],
  fit: {
    before: "This page is for sons and daughters of business owners who are starting something of their own. ",
    bold: "It is not for tech startups raising money from investors.",
    after: " Joining the family business instead? See ",
    link: { label: "family business consulting", href: "/services/family-business-consulting" },
  },
};

export const HOW = {
  eyebrow: "How I help",
  heading: { text: "First the idea. Then the customers.", red: "Then the business." },
  aimLabel: "What we aim for",
  steps: [
    { label: "Step 1", title: "Is it worth doing?", text: "Who will buy it, what they buy today, and what is left for you after costs. If the answer is no, I will say so before the money is spent.", aim: "A clear yes or no, with reasons you can show your father" },
    { label: "Step 2", title: "Start small and sell.", text: "We choose one route to your first customers: direct, dealers or online. You and your father agree how much to spend, and when to stop.", aim: "First customers, and a limit on what you can lose" },
    { label: "Step 3", title: "Build a business that runs.", text: "Once orders come in, we set a few goals for the quarter, who does what, and a short review every week.", aim: "Progress your father can see without having to ask" },
  ],
  father: {
    bold: "If you are the father reading this:",
    text: "join the first call. You will hear the same honest answer your son or daughter hears.",
  },
};

export const STORY = {
  eyebrow: "A founder I worked with",
  heading: { text: "Five business ideas on the table.", red: "One worth building." },
  caption: "Product design studio, Bangalore",
  columns: [
    { label: "The problem", text: "After ten years in software startups, he had five business ideas and had to decide which one to build." },
    { label: "What we did together", text: "Looked at what he is strongest at and most interested in, then sized the opportunity for each idea. A design studio for deep-tech companies fitted best." },
  ],
  nowLabel: "What has changed so far",
  now: [
    { strong: "2 clients", rest: " signed" },
    { strong: "4 more", rest: " close to signing" },
  ],
  note: "Client details are confidential.",
  below: "His background may be different from yours. The question is the same: which idea deserves your next few years?",
  link: { label: "Read client success stories", href: "/client-success-stories" },
};

export const WHO = {
  eyebrow: "Who I am",
  heading: { text: "I understand your father’s business.", red: "And I know what starting up feels like." },
  portraitAlt: "Premraj Menon, startup mentor in Bangalore",
  name: "Premraj Menon",
  role: "39+ years in business",
  rows: [
    { figure: "10 yrs", title: "I have been on your side of the table", text: "I co-founded Viworks Ventures, then ran growth and strategy on the management team at Neoffice. I know what it is like to start without a big company behind you." },
    { figure: "30 yrs", title: "I know how products reach customers", text: "I built sales through dealers and distributors at companies such as MRF, Apollo Tyres and Airtel, and ended as Chief Operating Officer of Tata Docomo’s Kerala Circle." },
    { figure: "Around 3,000", title: "I know families like yours", text: "MSME dealers and distributors I coached. Many were family businesses, and owners often asked me to help their children find their place." },
  ],
  link: { label: "About Premraj", href: "/about" },
};

export const FAQ = {
  eyebrow: "Questions",
  heading: { text: "Before you", red: "write to me." },
  allLink: { label: "See all questions", href: "/simpleworks-questions" },
};

export const BOOK: HowToStartCopy = {
  eyebrow: "How to start",
  heading: { text: "What do you want", red: "to start?" },
  ask: "Tap the one closest to your idea",
  message: { before: "Hi Premraj, I'm on your website's startup mentor page. I want to start ", after: ". Can we speak?" },
  startingWords: "something new",
  choices: [
    { label: "A new product", words: "a new product" },
    { label: "A new brand", words: "a new brand" },
    { label: "A distribution business", words: "a distribution business" },
    { label: "A dealership or franchise", words: "a dealership or franchise" },
    { label: "A service business", words: "a service business" },
    { label: "I am not sure yet", words: "something of my own, but I am not sure what" },
  ],
  steps: [
    { title: "I reply within", red: "one business day", text: "Myself, not an assistant." },
    { title: "We have a", red: "quick introductory call", text: "Your father is welcome to join." },
    { title: "You decide", red: "if you want", rest: "to go on", text: "You know the fee before we begin." },
  ],
  dataCta: "startup-closing",
};

export const ALSO = {
  before: "Also read: ",
  first: { label: "how to choose a cofounder, friend or skill-fit", href: "/blog/how-to-choose-a-cofounder-for-your-startup" },
  second: { label: "startup mentor or accelerator", href: "/blog/startup-mentor-vs-accelerator-in-india-two-jobs-founders-keep-confusing" },
};
