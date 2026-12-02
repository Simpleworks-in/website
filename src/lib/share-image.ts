// Default share image for WhatsApp, LinkedIn and X previews (1200 × 630).
// Next.js replaces a parent's openGraph/twitter object when a page sets its
// own, so every page that sets openGraph or twitter must include
// `images: [SHARE_IMAGE]` (or its own image, as /tamil-nadu-msme-consultant does).
export const SHARE_IMAGE = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Simpleworks Consulting: business consultant for MSME owners, Premraj Menon, Bangalore and across India",
};
