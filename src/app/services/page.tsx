import Image from "next/image";
import Link from "next/link";
import ContactLinks from "@/components/ContactLinks";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import h from "@/components/HowToStart.module.css";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ASK, MENU } from "@/content/services";
import { SHARE_IMAGE } from "@/lib/share-image";
import { whatsappPageName } from "@/lib/whatsapp";
import v from "./services.module.css";

// /services (handover, 24 Dec 2026): a picture menu. The owner taps the picture
// that looks like his situation and lands on that page. Copy lives in
// content/services.ts.

const WA_PAGE = whatsappPageName("/services");

const TITLE = "Business Advisory Services in India | Simpleworks Consulting";
const DESCRIPTION =
  "Business advisory services for founder-led MSMEs across India: strategy, sales and distribution, and execution from a boutique Bangalore consulting firm.";
const URL = "https://www.simpleworks.in/services";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Simpleworks Consulting",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.simpleworks.in" },
    { "@type": "ListItem", position: 2, name: "Services", item: URL },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── 1. THE FIVE PICTURES ── No fade: the pictures show at once. */}
      <section id="hero" className={v.menu}>
        <h1>{MENU.h1}</h1>
        <p className={v.question}>
          {MENU.question.text} <span className={v.red}>{MENU.question.red}</span>
        </p>
        <p className={v.lead}>{MENU.lead}</p>
        <ul className={v.plates}>
          {MENU.plates.map((plate, i) => (
            <li key={plate.href}>
              <Link href={plate.href}>
                <Image
                  src={plate.image}
                  alt={plate.alt}
                  width={800}
                  height={600}
                  priority={i < 3}
                  sizes="(min-width: 700px) 33vw, 44vw"
                />
                <div>
                  <h2>{plate.name}</h2>
                  <p>
                    {plate.service}
                    {plate.revenue && <span>{plate.revenue}</span>}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 2. NOT SURE? ASK ME. ── */}
      <section id="book" className={`reveal border-t-[0.5px] border-rule ${v.ask}`}>
        <Image
          src="/images/landing/prem-menon-portrait.webp"
          alt={ASK.portraitAlt}
          width={1024}
          height={1024}
          sizes="150px"
          className={v.portrait}
        />
        <h2 className={v.heading}>
          {ASK.heading.text} <span className={v.red}>{ASK.heading.red}</span>
        </h2>
        <div className={v.button}>
          <WhatsAppButton pageName={WA_PAGE} dataCta={ASK.dataCta} message={ASK.message} large />
        </div>
        <div className={`${h.or} ${v.contact}`}>
          <ContactLinks />
        </div>
        <div className={v.small}>
          {ASK.links.map((row) => (
            <p key={row[0].href}>
              {row.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </p>
          ))}
          <p>{ASK.notOffered}</p>
        </div>
      </section>

      {/* Phones only. */}
      <FloatingWhatsApp pageName={WA_PAGE} heroId="hero" hideWhileVisibleId="book" />
      <Reveal />
    </>
  );
}
