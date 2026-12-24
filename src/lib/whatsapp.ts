import { FACTS } from "../../content/facts";

// Every WhatsApp link on the site opens with a ready-typed message that names
// the page it came from, so Premraj can see where the enquiry started
// (handover, 2 Dec 2026). Pages without a name get the fallback message.

const PAGE_NAMES: Record<string, string> = {
  "/": "home",
  "/programmes": "pricing",
  "/services": "services",
  "/services/okr-consulting": "OKR consulting",
  "/msme-business-coach": "business coach",
  "/services/msme-consulting": "MSME consulting",
  "/services/small-business-consulting": "small business",
  "/services/family-business-consulting": "family business",
  "/client-success-stories": "client stories",
  "/startup-mentor-bengaluru": "startup mentor",
  "/tamil-nadu-msme-consultant": "Tamil Nadu",
  "/4p-framework": "4P framework",
  "/about": "about",
  "/contact": "contact",
};

// Pages whose message is not the usual "I think you can help" (24 Dec 2026).
const PAGE_MESSAGES: Record<string, string> = {
  "startup mentor": "Hi Premraj, I'm on your website's startup mentor page. I want to start something new. Can we speak?",
  "small business": "Hi Premraj, I'm on your website's small business page and I have one problem to solve. Can we speak?",
  "4P framework": "Hi Premraj, I read your 4P framework page and I think you can help. Can we speak?",
  "family business": "Hi Premraj, I'm on your website's family business page. My next generation is joining the business. Can we speak?",
};

/** The page name for a path, or null when the page has none. */
export function whatsappPageName(pathname: string | null | undefined): string | null {
  if (!pathname) return null;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path.startsWith("/blog/")) return "blog";
  return PAGE_NAMES[path] ?? null;
}

export function whatsappMessage(pageName: string | null): string {
  if (pageName && PAGE_MESSAGES[pageName]) return PAGE_MESSAGES[pageName];
  return pageName
    ? `Hi Premraj, I'm on your website's ${pageName} page and I think you can help. Can we speak?`
    : "Hi Premraj, I found you through your website and I think you can help. Can we speak?";
}

// encodeURIComponent leaves apostrophes as they are; they are encoded as %27
// as well so the link matches the handover's example exactly.
export function whatsappLink(pageName: string | null, message?: string): string {
  const text = encodeURIComponent(message ?? whatsappMessage(pageName)).replace(/'/g, "%27");
  return `https://wa.me/${FACTS.whatsappNumber}?text=${text}`;
}
