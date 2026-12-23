import { price } from "@/lib/programmes";

// Single source for the visible FAQ on /programmes and its FAQPage JSON-LD.
// Fees come from lib/programmes.ts, so they never differ between pages.
export const faqs: { q: string; a: string }[] = [
  {
    q: "How much does a business consultant cost in India?",
    a: `Many consultants bill by the hour or the day. I don’t. Each programme has one fixed fee, agreed before we start. The Simple Diagnostic is ${price("diagnostic")}. The Simple Reset is ${price("reset30")} for 30 days or ${price("reset60")} for 60 days. The Simple Counsel is ${price("counsel")} a month in person, and the Simple Advisory is ${price("advisory")} a month online, both with a three-month minimum. A Simple Custom Engagement gets one fixed quote, in writing.`,
  },
  {
    q: "Is the fee negotiable?",
    a: `No. Every owner pays the same fee, so you never have to wonder if someone got a better deal. If the budget is tight, start smaller: the Simple Diagnostic is ${price("diagnostic")}, and you can stop there.`,
  },
  {
    q: "Which programme should I start with?",
    a: "Most owners start with the Simple Diagnostic. It is the smallest step, and you can stop after it. If you already know the problem and have not been able to fix it, go straight to the Simple Reset. If you want a business mentor or coach every month, choose the Simple Counsel in person or the Simple Advisory online.",
  },
  {
    q: "How do I pay, and when?",
    a: "I send an invoice with a payment link, so you can pay by UPI, net banking or another way that suits you. You pay for the Diagnostic after our introductory call, before we begin. The 30-day Reset is billed at the end of the month, and the 60-day Reset in two monthly parts. The Counsel and the Advisory are billed at the end of each month.",
  },
  {
    q: "Can we work online?",
    a: "The Simple Advisory is fully online, anywhere in India. The Simple Diagnostic can be online or in person. The Simple Reset and the Simple Counsel are in person, so they suit owners in Bangalore.",
  },
];
