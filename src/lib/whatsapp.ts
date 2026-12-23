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
  "/services/small-business-consulting": "small business",
  "/client-success-stories": "client stories",
  "/startup-mentor-bengaluru": "startup",
  "/tamil-nadu-msme-consultant": "Tamil Nadu",
  "/about": "about",
  "/contact": "contact",
};

/** The page name for a path, or null when the page has none. */
export function whatsappPageName(pathname: string | null | undefined): string | null {
  if (!pathname) return null;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path.startsWith("/blog/")) return "blog";
  return PAGE_NAMES[path] ?? null;
}

export function whatsappMessage(pageName: string | null): string {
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
