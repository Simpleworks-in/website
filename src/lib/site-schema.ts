import { FACTS } from "../../content/facts";
import { offerCatalog } from "@/lib/programmes";

// Single sitewide entity graph: the practice (ProfessionalService) and its
// founder (Person). Rendered once in app/layout.tsx. Other pages reference these
// by @id — they must not define a second Organization / LocalBusiness / Person.
export const ORG_ID = "https://www.simpleworks.in/#organization";
export const PERSON_ID = "https://www.simpleworks.in/#prem";

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: FACTS.orgName,
      alternateName: FACTS.orgShortName,
      description:
        "Management consulting practice in Bengaluru working with Indian MSMEs on strategy, go-to-market and execution.",
      url: "https://www.simpleworks.in",
      logo: "https://www.simpleworks.in/icon-512.png",
      image: [
        "https://www.simpleworks.in/hero-illustration.png",
        "https://www.simpleworks.in/og-default.jpg",
      ],
      foundingDate: "2026-06",
      email: FACTS.email,
      telephone: FACTS.phoneSchema,
      priceRange: "₹₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: FACTS.locality,
        addressLocality: FACTS.city,
        addressRegion: FACTS.region,
        postalCode: FACTS.postalCode,
        addressCountry: "IN",
      },
      founder: { "@id": PERSON_ID },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Bengaluru" },
        { "@type": "State", name: "Tamil Nadu" },
      ],
      // Prices come from lib/programmes.ts, the same constant the pages render.
      hasOfferCatalog: offerCatalog,
      knowsAbout: [
        "Management consulting",
        "MSME business strategy",
        "Go-to-market strategy",
        "OKR implementation",
        "Business execution",
        "Family business advisory",
      ],
      // Only live profiles that are spelled exactly "Simpleworks Consulting".
      sameAs: [
        "https://www.linkedin.com/company/simpleworks-consulting/",
        "https://www.instagram.com/simpleworksconsulting/",
        "https://www.google.com/maps?cid=13152317465436300618",
      ],
      hasMap: "https://www.google.com/maps?cid=13152317465436300618",
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: FACTS.founder,
      jobTitle: "Founder and Principal Consultant",
      image: "https://www.simpleworks.in/prem-menon.png",
      worksFor: { "@id": ORG_ID },
      email: FACTS.email,
      telephone: FACTS.phoneSchema,
      knowsAbout: [
        "Management consulting",
        "Go-to-market strategy",
        "OKR implementation",
        "MSME growth",
      ],
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Christ University, Bengaluru",
        },
        {
          "@type": "EducationalOrganization",
          name: "Indian Institute of Management Bangalore",
        },
        {
          "@type": "EducationalOrganization",
          name: "Ross School of Business, University of Michigan",
        },
      ],
      sameAs: [
        "https://www.linkedin.com/in/premraj/",
        "https://premraj.substack.com/",
        "https://x.com/nonemmerp",
      ],
    },
  ],
};
