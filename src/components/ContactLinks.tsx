import { FACTS } from "../../content/facts";

// Calendar, phone and email with red line icons: in "How to start" and on
// /services. The parent supplies the layout (.or in HowToStart.module.css).
const CALENDAR = { label: "Choose a slot in my calendar", href: "https://calendar.app.google/rVCgwR2PUwPorN658" };

function LineIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="-1 -1 26 26"
      aria-hidden="true"
      fill="none"
      className="stroke-red"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export default function ContactLinks() {
  return (
    <>
      <a href={CALENDAR.href} data-cta="contact-calendar" target="_blank" rel="noopener noreferrer">
        <LineIcon>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M3 9.5h18M8 2v4M16 2v4M7.5 13.5h.01M12 13.5h.01M16.5 13.5h.01M7.5 17h.01M12 17h.01" />
        </LineIcon>
        {CALENDAR.label}
      </a>
      <a href={`tel:${FACTS.phone.replace(/\s/g, "")}`}>
        <LineIcon>
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
        </LineIcon>
        {FACTS.phone}
      </a>
      <a href={`mailto:${FACTS.email}`} data-cta="contact-email">
        <LineIcon>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <polyline points="2,4 12,13 22,4" />
        </LineIcon>
        {FACTS.email}
      </a>
    </>
  );
}
