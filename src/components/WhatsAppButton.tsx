import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";

// The one WhatsApp button on the site (handover, 2 Dec 2026). Every link that
// opens WhatsApp uses it: green logo, the label "WhatsApp Premraj", white background.
// The logo sits on white; on hover the button takes a light tint of the brand
// red (bg-red/10, Premraj 2 Dec 2026). Text stays ink, the logo stays green. LeadTracking
// reports the click as `whatsapp_click` with this button's data-cta.
//
// pageName: the page's name in the typed message ("pricing", "home"…); pass
// null for pages without one and the fallback message is used.
export default function WhatsAppButton({
  pageName,
  dataCta,
  large = false,
  message,
}: {
  pageName: string | null;
  dataCta: string;
  /** Full-width version for the homepage contact box. */
  large?: boolean;
  /** Overrides the page's usual prefilled message. */
  message?: string;
}) {
  return (
    <a
      href={whatsappLink(pageName, message)}
      data-cta={dataCta}
      target="_blank"
      rel="noopener noreferrer"
      className={`items-center whitespace-nowrap rounded-[1px] border-red bg-white text-ink transition-colors hover:bg-red/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        large
          ? "mt-[22px] flex min-h-[54px] w-full justify-center border-[1.5px] text-[18px]"
          : "inline-flex min-h-[44px] border px-5 text-[14px] tracking-wide-2"
      }`}
    >
      <WhatsAppIcon size={20} />
      WhatsApp Premraj
    </a>
  );
}
