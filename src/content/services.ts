// All /services copy, in page order (handover, 24 Dec 2026). The page is a
// picture menu and short on purpose: do not add text.
export const MENU = {
  h1: "Business advisory services for MSMEs in Bangalore & India",
  question: { text: "What brings you", red: "here today?" },
  lead: "Here is what I have to offer. Click the one you think fits your problem to know more.",
  // The pictures are the banner pictures of the five pages, cropped to one
  // size. If a banner picture changes, change it here too.
  plates: [
    {
      image: "/images/services/services-find.jpg",
      alt: "A small business owner in his warehouse, on a video call with Premraj Menon",
      name: "I know the problem, not the cause",
      service: "Small Business Consulting, ",
      revenue: "₹2–20 crore",
      href: "/services/small-business-consulting",
    },
    {
      image: "/images/services/services-fix.jpg",
      alt: "An MSME owner explaining his problem to Premraj Menon across a table",
      name: "One problem my team can’t fix",
      service: "MSME Consulting, ",
      revenue: "₹10–200 crore",
      href: "/services/msme-consulting",
    },
    {
      image: "/images/services/services-guide.jpg",
      alt: "A founder standing with arms crossed on his factory floor",
      name: "Guide me all year",
      service: "MSME Business Coach",
      href: "/msme-business-coach",
    },
    {
      image: "/images/services/services-children.jpg",
      alt: "A son and daughter leading the team in the family factory while their father looks on, smiling",
      name: "My children are joining the business",
      service: "Family Business Consulting",
      href: "/services/family-business-consulting",
    },
    {
      image: "/images/services/services-new.jpg",
      alt: "A father and son in the family warehouse, the son holding a box with his new product",
      name: "My son wants to start something new",
      service: "Startup Mentor, for sons and daughters",
      href: "/startup-mentor-bengaluru",
    },
  ] as { image: string; alt: string; name: string; service: string; revenue?: string; href: string }[],
};

export const ASK = {
  portraitAlt: "Premraj Menon",
  heading: { text: "Not sure?", red: "Ask me." },
  message: "Hi Premraj, I'm on your website's services page. I am not sure where to start. Can we speak?",
  dataCta: "final-cta",
  // Keep every link: the two blog posts have no other text link on the site.
  links: [
    [
      { label: "Sales & Distribution Strategy", href: "/services/gtm-consulting" },
      { label: "Strategy Implementation", href: "/services/execution-consulting" },
      { label: "Quarterly goals (OKRs)", href: "/services/okr-consulting" },
      { label: "MSME consultant in Tamil Nadu", href: "/tamil-nadu-msme-consultant" },
    ],
    [
      { label: "Client Stories", href: "/client-success-stories" },
      { label: "Pricing", href: "/programmes" },
      {
        label: "First time with a consultant?",
        href: "/blog/what-to-expect-in-a-first-consulting-engagement-it-s-not-what-you-think",
      },
      {
        label: "Why an independent consultant?",
        href: "/blog/why-indian-msm-es-should-hire-an-independent-consultant-not-a-big-firm",
      },
    ],
  ],
  notOffered: "Not offered: tax, accounts, loans, Udyam or GST registration.",
};
