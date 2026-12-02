# Release notes: menu labels and WhatsApp button (2 Dec 2026)

This note stands in for a PR description. It covers the handover
"menu labels and order, WhatsApp button" and was shipped straight to main.

## Part A. Menu

- Header and mobile menu: About, Services, Pricing, Client Stories, Startups,
  Blog, Resources, Contact. Both menus read the same list in `src/components/Nav.tsx`.
- Footer: About, Services, Pricing, Client Stories, Startups, MSME Business Coach,
  Blog, Resources, Tamil Nadu, Questions, Contact. MSME Business Coach is not in
  the handover table; Premraj chose to keep it, after Startups.
- URLs unchanged. The active-link highlight is keyed on the URL (`isActive(link.href)`),
  so the rename can't break it.
- Between 1024 and 1280px the header still shortens "Client Stories" to "Stories".

### Other hits for the old menu names (reported, not changed)

| File | Text | What it is |
|---|---|---|
| `keystatic.config.ts:237` | `Client stories` | Keystatic admin field label |
| `content/questions-page.yaml:122` | `[Programmes page](/programmes)` | FAQ answer link text |
| `src/app/programmes/page.tsx:313` | `name: "Programmes"` | Breadcrumb JSON-LD name |
| `src/app/programmes/page.tsx:48, 50` | `Programmes & Fees`, H1 `…Fees & Programmes` | Eyebrow and H1 (out of scope) |
| `src/app/programmes/page.tsx:267` | `Client stories` | Section eyebrow |
| `src/app/services/gtm-consulting/page.tsx:122, 185` | `Client stories`, `Programmes and fees` | Section eyebrows |
| `src/app/msme-business-coach/page.tsx:211, 215, 867` | `see Programmes`, `See the Programmes page`, `See Programmes →` | In-page link text |
| `src/app/services/small-business-consulting/page.tsx:801` | `see Programmes →` | In-page link text |
| `src/app/services/family-business-consulting/page.tsx:891` | `See Programmes →` | In-page link text |
| `src/app/business-growth-review/page.tsx:484–488` | `Programmes page` | FAQ link text |
| `src/lib/stories-live.ts:6` | `"Client stories" link` | Code comment |

## Part B. WhatsApp button

- One shared component, `src/components/WhatsAppButton.tsx` (props `pageName`, `dataCta`):
  green WhatsApp logo (`#25D366`, `aria-hidden`), label `WhatsApp`, white background,
  red border, 44px tall. Hover gives a light red tint (bg-red/10); text stays ink and the logo stays green.
  It never sits on red.
- Message: `Hi Premraj, I'm on your website's {page} page and I think you can help. Can we speak?`
  Pages without a name get the fallback. Page names live in `src/lib/whatsapp.ts`.
  The link uses `encodeURIComponent`, plus `'` → `%27`, because `encodeURIComponent`
  leaves apostrophes alone; the pricing link now matches the handover example exactly.
- Every `wa.me` link uses it, including the in-text links and the
  business-growth-review booking buttons (Premraj's choice: every wa.me link).
  Page-specific typed messages were replaced with the standard one (Premraj's choice).
- The phone-only floating pill (`FloatingWhatsApp`) has the same label and message.
- Pages using the fallback message: /business-growth-review, /services/msme-consulting,
  /services/execution-consulting, /services/gtm-consulting,
  /services/family-business-consulting, /blog (listing), /resources,
  /simpleworks-questions, the policy pages.

### WhatsApp links before this release

The header and mobile menu button was "WhatsApp Premraj" (`data-cta="nav"`, from the `<nav>`) on every page.

| Page | Old label | data-cta |
|---|---|---|
| / | Let’s discuss your business | hero |
| / | Sound familiar? Tell Premraj which one → | recognise |
| / | Talk to Premraj directly → | why |
| / | Let’s have a quick introductory call → | programmes |
| / | or WhatsApp Premraj | contact-whatsapp |
| / and /contact (form) | Message on WhatsApp / message on WhatsApp | contact-form-success / contact-form-error |
| /business-growth-review | Book a growth review | hero |
| /business-growth-review | Book a growth review | portrait |
| /business-growth-review | Book an introductory call | final-cta |
| /client-success-stories | Message us on WhatsApp → | stories-cta |
| /contact | WhatsApp Premraj | contact-hero-whatsapp |
| /contact | WhatsApp Premraj | contact-whatsapp |
| /msme-business-coach | WhatsApp Premraj | hero |
| /msme-business-coach | Sound familiar? Tell Premraj which one → | recognise |
| /msme-business-coach | WhatsApp Premraj | bio |
| /msme-business-coach | WhatsApp Premraj | next-step |
| /msme-business-coach | Ask Premraj on WhatsApp → | faq |
| /msme-business-coach | WhatsApp Premraj | final-cta |
| /msme-business-coach | WhatsApp Premraj (floating) | floating |
| /programmes | Start with a WhatsApp message → | programmes-hero |
| /programmes | Message us on WhatsApp → | programmes-closing |
| /services | Let’s discuss your business → | hub-hero |
| /services | Sound familiar? Tell Premraj which one → | hub-recognise |
| /services | Tell Premraj what is holding your business back → | hub-closing |
| /services/execution-consulting | Start with a WhatsApp message → | execution-hero |
| /services/execution-consulting | Message us on WhatsApp → | execution-closing |
| /services/family-business-consulting | WhatsApp Premraj | hero, recognise, bio, next-step, final-cta |
| /services/family-business-consulting | WhatsApp Premraj (floating) | floating |
| /services/gtm-consulting | Start with a WhatsApp message → | gtm-hero |
| /services/gtm-consulting | Tell Premraj how you sell today → | gtm-proof |
| /services/gtm-consulting | Ask which programme fits → | gtm-programmes |
| /services/gtm-consulting | Message us on WhatsApp → | gtm-closing |
| /services/msme-consulting | Start with a WhatsApp message → | msme-hero |
| /services/msme-consulting | Message us on WhatsApp → | msme-closing |
| /services/okr-consulting | WhatsApp Premraj | okr-hero, okr-example, okr-closing |
| /services/small-business-consulting | WhatsApp Premraj | hero, recognise, bio, next-step, final-cta |
| /services/small-business-consulting | WhatsApp Premraj (floating) | floating |
| /startup-mentor-bengaluru | Start with a WhatsApp message → | startup-hero |
| /startup-mentor-bengaluru | Sound familiar? Tell Premraj which one → | startup-recognise |
| /startup-mentor-bengaluru | Talk to Premraj directly → | startup-why |
| /startup-mentor-bengaluru | Message us on WhatsApp → | startup-closing |
| /tamil-nadu-msme-consultant | WhatsApp Premraj | tn-hero |
| /tamil-nadu-msme-consultant | Sound familiar? Tell Premraj which one | tn-situations |
| /tamil-nadu-msme-consultant | Talk to Premraj directly | tn-why |
| /tamil-nadu-msme-consultant | WhatsApp Premraj | tn-closing |

Every data-cta value above is unchanged.

### Differences from the handover

- The handover says "Let's have a quick introductory call →" goes to `#contact`.
  On the home page it opened WhatsApp (`data-cta="programmes"`), so it is now the
  WhatsApp button. "Book an appointment" opens Google Calendar and is untouched.

## Part C. Tracking

- `src/components/LeadTracking.tsx` pushes `whatsapp_click` to the dataLayer on every
  wa.me click, with `page_path` and `link_location` (the nearest `data-cta`).
  Checked in the browser: GTM-KHTKH87J loads and the event is pushed.
  GTM itself was not changed. Whether a GA4 tag in the container fires on
  `whatsapp_click` can only be checked in GTM.
