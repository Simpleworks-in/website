// Which service page (hub) each blog post belongs to. Used for the
// "Related posts" block on every post: three posts from the same hub, newest
// first, topped up from the same category. Add a new post's slug here to
// group it; unlisted posts fall back to their category.
export const POST_HUBS: Record<string, string> = {
  "how-to-build-a-90-day-gtm-plan-a-complete-framework-for-small-business-owners-with-limited-marketing-budgets": "/services/gtm-consulting",
  "gtm-strategy-vs-growth-strategy-why-confusing-the-two-stalls-your-revenue": "/services/gtm-consulting",
  "the-go-to-market-strategy-most-indian-msm-es-skip-and-why-it-s-costing-them": "/services/gtm-consulting",
  "the-founder-s-dilemma-why-a-gtm-mentor-is-your-most-underrated-growth-asset": "/services/gtm-consulting",
  "who-is-your-customer-really": "/services/gtm-consulting",
  "online-sales-strategy-for-manufacturers-in-india-why-the-marketplace-listing-is-only-the-start": "/services/gtm-consulting",
  "why-retail-and-distribution-msm-es-in-india-are-hitting-a-wall-and-how-to-scale-through-it": "/services/gtm-consulting",
  "okr-consulting-for-indian-msm-es-why-less-is-more": "/services/okr-consulting",
  "okr-for-small-business-india-why-you-probably-need-kp-is-first": "/services/okr-consulting",
  "ok-rs-for-startups-why-most-founders-get-them-wrong-after-series-a": "/services/okr-consulting",
  "why-90-of-indian-msm-es-have-no-real-strategy-and-the-3-step-fix": "/services/msme-consulting",
  "business-strategy-consulting-for-indian-msm-es-how-the-simpleworks-4-p-framework-turns-problems-into-plans": "/services/msme-consulting",
  "msme-consulting-why-a-focused-firm-delivers-more-than-a-full-service-one": "/services/msme-consulting",
  "msme-business-consulting-in-india-has-a-sequencing-problem-here-is-how-simpleworks-solves-it": "/services/msme-consulting",
  "how-indian-msm-es-can-break-through-the-10-year-revenue-ceiling": "/services/msme-consulting",
  "my-msme-business-not-growing-4-plateaus-at-rs-10-50-crores": "/services/msme-consulting",
  "how-to-grow-your-msme-stop-adding-start-removing-the-constraint-holding-you-back": "/services/msme-consulting",
  "building-an-msme-in-bengaluru-the-opportunities-most-founders-miss-and-the-traps-most-walk-into": "/services/msme-consulting",
  "is-your-family-business-ready-for-the-next-generation-5-hard-questions-every-owner-must-answer": "/services/family-business-consulting",
  "how-do-you-prepare-a-second-generation-leader-to-take-over-a-family-business-a-practical-succession-plan": "/services/family-business-consulting",
  "why-family-msm-es-must-separate-ownership-from-management-to-scale": "/services/family-business-consulting",
  "founder-dependency-fix-the-decisions-before-the-org-chart": "/services/execution-consulting",
  "how-to-make-your-business-run-without-the-owner": "/services/execution-consulting",
  "from-founder-to-ceo-how-indian-msme-leaders-build-businesses-that-run-without-them": "/services/execution-consulting",
  "how-to-build-accountability-in-a-50-person-msme-business-without-bureaucracy": "/services/execution-consulting",
  "why-strategy-execution-fails-in-indian-msm-es-and-what-to-do-about-it": "/services/execution-consulting",
};

export const CATEGORY_HUBS: Record<string, string> = {
  strategy: "/services/msme-consulting",
  growth: "/services/gtm-consulting",
  execution: "/services/execution-consulting",
  okr: "/services/okr-consulting",
};
