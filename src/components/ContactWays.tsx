import { FACTS } from "../../content/facts";
import styles from "@/app/home.module.css";

// Book a time, call, email: under the WhatsApp button in the "How to start" box.
export default function ContactWays({
  calendar,
  callTerm,
  emailTerm,
}: {
  calendar: { term: string; label: string; href: string };
  callTerm: string;
  emailTerm: string;
}) {
  return (
    <dl className={styles.ways}>
      <div>
        <dt>{calendar.term}</dt>
        <dd>
          <a href={calendar.href} data-cta="contact-calendar" target="_blank" rel="noopener noreferrer">
            {calendar.label} &rarr;
          </a>
        </dd>
      </div>
      <div>
        <dt>{callTerm}</dt>
        <dd>
          <a href={`tel:${FACTS.phone.replace(/\s/g, "")}`}>{FACTS.phone}</a>
        </dd>
      </div>
      <div>
        <dt>{emailTerm}</dt>
        <dd>
          <a href={`mailto:${FACTS.email}`} data-cta="contact-email">
            {FACTS.email}
          </a>
        </dd>
      </div>
    </dl>
  );
}
