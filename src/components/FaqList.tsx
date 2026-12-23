import type { FaqItem } from "@/lib/faqs";

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// The accordion used by /msme-business-coach and /programmes. The first
// `openCount` questions are open when the page loads.
export default function FaqList({ items, openCount = 1 }: { items: readonly Pick<FaqItem, "q" | "a" | "aHtml">[]; openCount?: number }) {
  return (
    <div className="max-w-[900px] border-b-[0.5px] border-rule">
      {items.map((item, i) => (
        <details key={item.q} open={i < openCount} className="faq-item border-t-[0.5px] border-rule">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] [&::-webkit-details-marker]:hidden">
            <h3 className="text-[18px] md:text-[20px] font-bold leading-[1.4] text-ink">{item.q}</h3>
            <span aria-hidden="true" className="faq-pm flex-shrink-0 text-[26px] leading-none text-red transition-transform duration-200">
              +
            </span>
          </summary>
          <div
            className="text-[16px] md:text-[17px] leading-[1.78] text-mid pb-[26px] max-w-[760px] [&_a]:text-red [&_a]:underline hover:[&_a]:no-underline"
            dangerouslySetInnerHTML={{ __html: item.aHtml ?? `<p>${escapeHtml(item.a)}</p>` }}
          />
        </details>
      ))}
    </div>
  );
}
