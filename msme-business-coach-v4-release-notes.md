# Release notes: /msme-business-coach v4 (2 Dec 2026)

Stands in for a PR description. Shipped straight to main.
Handover: `msme-business-coach-v4-handover.md`.

## Decisions taken with Premraj before building

| Handover point | Found | Decision |
|---|---|---|
| Title and meta frozen until 17 Dec | Already changed earlier on 2 Dec (commit d1bff0a) to `MSME Business Coach in India \| Simpleworks Consulting`; meta ended `Fixed, published fees.` | Title is now `MSME Business Coach in India \| Simpleworks, Bangalore` (title, og, twitter). Meta: same text without the fees phrase. |
| Keep the five-stage "How it works" section; remove the fees section | Both were one section (`How it works, and what it costs`) | Five stages and the blog link kept; price blocks and "fees are fixed and published" removed; eyebrow now `How it works`. |
| FAQ 3 and FAQ 6 | Handover text credits the Simple Counsel with two sessions a month and online delivery; `src/lib/delivery.ts` says Counsel is in person and Advisory online | Handover text used as written (Premraj's call). Worth a second look. |
| "His own MSME" (Decision 2) | Site-wide wording since this morning is "10 years inside MSMEs" | This page uses "his own MSME" in the hero, stat and Premraj section (Premraj's call). FAQ 11 keeps the handover's "working in MSMEs" wording. |
| Case-study illustration | Brake-disc art not supplied | Premraj chose the red car watercolour already used on the homepage and client stories (`/images/stories/automobile-components-manufacturer/image.webp`, alt `Watercolour illustration of a red car`). |

## Other notes

- Copy is in `page.tsx`, not Keystatic: this page has never had a Keystatic entry.
- The 12 FAQs live in `src/lib/faqs.ts` (`coachFaqIds`); the visible list and the FAQPage JSON-LD both come from `getFaqs(coachFaqIds)`. One FAQPage block.
- The live H1 matches the handover: `Business Coach for MSME Owners in India`. The big "Is your business busy every day…" line stays as the headline.
- Explainer H2 text unchanged; the red span moved from "one-to-one MSME business coach" to "different", as the handover specifies.
- Hero: removed "(Bengaluru)" from the location line. The avatar row and "Premraj replies personally" line stay.
- The "Read more" section lost its `border-b` (borders are `border-t` only).
- The Service JSON-LD (with programme prices) is unchanged.

## data-cta values

Kept: `hero`, `recognise`, `final-cta`, `floating`, `nav`.
Gone with the sections the handover removes: `bio` (Premraj bio button), `next-step` (button in the old "What happens after you message"), `faq` (button beside the old FAQ), `fees` (link "See what the Diagnostic covers →").

## Sections removed (text as it was)

### Recognise intro and image
Intro: "If you're running a business in the ₹10–200 crore range and feeling any of this, you're in the right place." Image `owner-thinking.webp`. Old quotes: "My team executes, but we keep missing targets somehow." · "Every decision still comes back to my desk." · "We've tried consultants before. Got a report. Nothing changed on the ground." · "I've attended MSME coaching sessions. Good ideas in the room, but the real work back in my business is different." · "We have no real GTM plan — we just chase every lead that comes."

### What's different after we work together
Case header: "Business coaching for manufacturing: a recent engagement" / "Flat for two years, two clients carrying the business." / "Automobile components manufacturer · Bangalore · Simple Diagnostic". Line: "Recent engagements have been with trading and manufacturing companies. The problems differ, but the work usually lands in one of four places." Before/after blocks:
- Regulation: "New regulations change the rules, and the old way of growing stops working." → "A growth plan rebuilt around the new rules."
- Internal process: "Internal processes have grown around the founder, and every decision waits on your desk." → "Streamlined processes your team can run."
- Go-to-market: "No real GTM plan. The team chases every lead that comes." → "A GTM plan co-created with your team, so they own it."
- Review: "Targets get set, but nobody looks at them until the month is over." → "A review model with a weekly rhythm, so course correction happens early."
Footnote: "From recent engagements with trading and manufacturing companies. Client names are kept confidential."

### Long bio (shared PremrajBio component)
Lead: "Most advisors bring one view of a business. Premraj Menon brings two: the C-suite view from 30 years in large companies, rising to COO with full P&L, and the owner's view from 10 years inside MSMEs. He now works as a business coach in Bangalore for founder-led MSMEs and SMEs." Meaning: "What that means for you: boardroom discipline on strategy, P&L and review, applied to a business where the owner signs every cheque." Plus the company-by-company career list (still on `/about` and `/services/small-business-consulting`).

### Old fit section ("MSME business coaching works best for these situations")
Intro: "One-to-one coaching for MSME and SME owners whose business has outgrown running on the owner's memory and time. A business coach for MSMEs earns his fee in these five situations:"
- Manufacturing & industrial MSMEs: "You run a factory, a component supplier, or a process business — and you're trying to grow revenue without adding complexity you can't manage. As a business coach for manufacturing businesses, Premraj works on the commercial side: customers, channels and the cash cycle. Not plant capacity or quality systems."
- Consumer goods & distribution businesses: "You have a product in the market but the channel strategy isn't working — you're over-reliant on one customer, one geography, or one distributor. Building revenue through channels is Premraj's home ground."
- Family business successors: "You've taken over from a founder-parent and are navigating the balance between respecting what's been built and leading where it needs to go. Many family businesses in India asked Premraj to help bring the next generation in and get the family clear on direction."
- First-generation entrepreneurs: "You've crossed ₹10 crore in revenue but growth has plateaued — and you're not sure whether the problem is strategy, sales, or execution."
- Founders preparing for a growth leap: "You have a clear ambition — a new market, a new product line, a new city — and need structured thinking before you commit resources."
- "Running a startup? See startup mentoring →" (link to `/startup-mentor-bengaluru`)
- "Where we work. Based in Bangalore. In-person coaching happens on site in Bangalore. The Simple Diagnostic and the Simple Advisory run online across India. Also working with MSME owners across Tamil Nadu." (link to `/tamil-nadu-msme-consultant`)

### Old "What happens after you message"
Steps: "You send a short WhatsApp message." · "Premraj replies himself." · "You talk it through. No pitch, no commitment." Line: "If it's a fit, most founders start with the Simple Diagnostic: one problem you name, worked through in half a day. You pay after the engagement, not before. Premraj will sign an NDA before you share your numbers."

### Fees (inside "How it works, and what it costs")
- "Premraj Menon's fees are fixed and published. No hourly billing."
- Start here: The Simple Diagnostic, ₹25,000, "Half a day · In person or online". "One problem you name. A three-hour working session (two or three shorter sessions online), a written brief and a one-hour walkthrough. Paid after the engagement." Link "See what the Diagnostic covers →" (`/business-growth-review`).
- "Then, ongoing coaching. Choose how you work."
- The Simple Counsel (In person · Bangalore), ₹75,000 / month, three-month minimum: "Your senior business mentor, in person in Bangalore. Two sessions a month on your agenda, WhatsApp access for live decisions while the plan is being carried out, and a quarterly review with your leadership team."
- The Simple Advisory (Online · Across India), ₹35,000 / month, three-month minimum: "A senior sounding board, online. Two 90-minute sessions a month on your agenda and a short written summary after each. Paid at the end of each month. You can start here without a Diagnostic."
- "Need hands-on fixing on site? The 30 or 60-day Simple Reset adds a weekly on-site visit. See Programmes →"

### Explainer body text (replaced by the short versions)
- Role: "An MSME business coach is not a trainer, not a motivational speaker, and not a management consultant in the traditional sense." / "The role sits in a specific space: helping a founder or business leader think more clearly, make better decisions, and build the structures — strategy, GTM, execution, OKRs — that allow the business to grow without depending entirely on the founder's bandwidth." Two columns: "Most MSME coaching in India / One framework, many businesses" and "One-to-one coaching / One business. Yours."
- Why: intro "There are plenty of coaching options for Indian MSME founders…" and four cards: "Built entirely around your business", "39 years of senior operating experience", "No reports left behind on a desk", "Built for founders Premraj can sit across the table from".

### Old closing call to action
"Next step" / "Ready to think clearly about your business?" / "Start with a quick introductory conversation. No commitment, no pitch — just a clear-eyed look at what your MSME is dealing with and whether this helps." (The tel: and mailto: line is kept.)

## FAQs removed (replaced by the 12 in the handover)

1. **What does an MSME business coach do differently from a consultant?** A management consultant typically arrives with a framework, applies it, produces a plan, and hands it over. A business coach stays in the conversation longer — asking the right questions, challenging assumptions, and working alongside you as you implement. In practice, Premraj's engagements combine both — structured consulting thinking with the continuity of a coaching relationship. You don't just get a plan; you get someone who stays until it's moving. *(Question kept; answer replaced.)*
2. **Is business coaching in India available online?** Yes. The Simple Diagnostic and the Simple Advisory run fully online, wherever you are in India. The Simple Counsel is in person, so it suits founders in or able to meet in Bangalore. *(Question kept; answer replaced with the handover's.)*
3. **What size of business benefits most from MSME business coaching?** The engagement works best for established businesses in the ₹10 crore to ₹200 crore revenue range. This includes MSMEs that have hit a growth ceiling and family businesses navigating a transition. The common thread is a founder or leadership team making real decisions about strategy, market, or execution — and needing a rigorous thinking partner.
4. **Do you coach SMEs as well as MSMEs?** Yes. SME (small and medium enterprises) and MSME describe much the same businesses. MSME is the term Indian law uses, and it adds micro enterprises. Simpleworks works as a business coach for SMEs and MSMEs alike, usually founder-led businesses with ₹10–200 crore in revenue. SME business coaching runs in person in Bangalore or online across India.
5. **How is a coaching engagement structured?** Most founders start with the Simple Diagnostic: one problem you name, a three-hour working session, a written brief and a one-hour walkthrough. Ongoing coaching follows if it's useful: the Simple Counsel in person in Bangalore, or the Simple Advisory online. If you already know you want a monthly sounding board online, you can start with the Advisory.
6. **How much does MSME business coaching cost?** Fees are fixed and published. The Simple Diagnostic is ₹25,000, paid after the engagement. The Simple Counsel is ₹75,000 a month in person, with a three-month minimum. The Simple Advisory is ₹35,000 a month for two 90-minute sessions online, also with a three-month minimum. For hands-on work on site there is also a 30 or 60-day Simple Reset; see Programmes. There's no hourly billing.
7. **How is this different from group MSME coaching programmes or bootcamps?** Group programmes work through a shared curriculum applied to dozens or hundreds of businesses simultaneously. They're affordable and useful for building frameworks. But they can't diagnose your specific business, surface your specific growth constraint, or build a plan around your specific market. A one-to-one MSME business coach does exactly that. This engagement is built entirely around your business — nothing generic. Group programmes usually publish their fees; most one-to-one coaches don't. Simpleworks does. See the Programmes page.
8. **What industries does Simpleworks Consulting work with?** Most clients are in manufacturing, consumer goods, retail and distribution, professional services, or early-stage technology and SaaS businesses. Premraj has operating experience across Consumer Durables, Automotive and Tyres, Telecom, and SaaS — so these are the verticals where the coaching is most grounded.
9. **What is the first step?** A quick introductory conversation — no agenda, no pitch. You share what your business is dealing with and what you're trying to solve. From there, you both decide whether to go further. No commitment until that conversation has happened.

## After deploy (for Premraj)

- Search Console → URL Inspection → Request indexing for `/msme-business-coach`.
- The title changed on 2 Dec as well as the body, so the 17 Dec check can't separate the two effects.
