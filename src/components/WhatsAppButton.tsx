import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";

// The one WhatsApp button on the site (handover, 2 Dec 2026). Every link that
// opens WhatsApp uses it: green logo, the label "WhatsApp", white background.
// The logo sits on white, or on ink when hovered, never on red. LeadTracking
// reports the click as `whatsapp_click` with this button's data-cta.
//
// pageName: the page's name in the typed message ("pricing", "home"…); pass
// null for pages without one and the fallback message is used.
export default function WhatsAppButton({
  pageName,
  dataCta,
}: {
  pageName: string | null;
  dataCta: string;
}) {
  return (
    <a
      href={whatsappLink(pageName)}
      data-cta={dataCta}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[44px] items-center rounded-[1px] border border-red bg-white px-5 text-[14px] tracking-wide-2 text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <WhatsAppIcon size={20} />
      WhatsApp
    </a>
  );
}
