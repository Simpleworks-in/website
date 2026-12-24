"use client";

import { STORIES_PAGE_LIVE } from "@/lib/stories-live";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import logo from "../../public/Simpleworks_image_only_S.png";
import { whatsappPageName } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";

const baseLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/programmes", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

const links = STORIES_PAGE_LIVE
  ? [
      ...baseLinks.slice(0, 3),
      // Full label from 1280px; "Stories" between 1024 and 1280, where the menu is tight.
      {
        href: "/client-success-stories",
        label: "Client Stories",
        shortLabel: "Stories",
        lgOnly: true,
      },
      ...baseLinks.slice(3),
    ]
  : baseLinks;

// Services dropdown (handover, 12 Dec 2026). OKR is left out on purpose; one
// level only. The links are always in the HTML and hidden with CSS when closed.
const serviceGroups = [
  {
    label: "By your business",
    items: [
      {
        href: "/services/msme-consulting",
        label: "MSME Consulting",
        line: "Founder-led, ₹10–200 crore revenue",
      },
      {
        href: "/services/small-business-consulting",
        label: "Small Business Growth & Coaching",
        line: "A working thinking partner for owners",
      },
      {
        href: "/services/family-business-consulting",
        label: "Family Business Consulting",
        line: "Handover and next generation",
      },
      {
        href: "/startup-mentor-bengaluru",
        label: "Startup Mentor",
        line: "Starting something new with family support",
      },
    ],
  },
  {
    label: "By your problem",
    items: [
      {
        href: "/services/gtm-consulting",
        label: "Sales & Distribution Strategy",
        line: "Revenue has stopped growing",
      },
      {
        href: "/services/execution-consulting",
        label: "Strategy Implementation",
        line: "The team is not taking ownership",
      },
      {
        href: "/msme-business-coach",
        label: "MSME Business Coach",
        line: "Every decision comes to you",
      },
    ],
  },
];

const PANEL_WIDTH = 680;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false); // desktop dropdown
  const [mSvcOpen, setMSvcOpen] = useState(false); // mobile accordion
  const [shift, setShift] = useState(0);
  const svcRef = useRef<HTMLLIElement>(null);
  const svcBtnRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const mPanelId = useId();

  // Keep the 680px panel inside the window at the narrowest desktop width.
  useEffect(() => {
    if (!svcOpen || !svcRef.current) return;
    const left = svcRef.current.getBoundingClientRect().left;
    const room = document.documentElement.clientWidth - 16 - left - PANEL_WIDTH;
    setShift(Math.min(0, room));
  }, [svcOpen]);

  useEffect(() => {
    if (!svcOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSvcOpen(false);
        svcBtnRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) {
        setSvcOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [svcOpen]);

  const pageName = whatsappPageName(pathname);

  const isActive = (href: string) =>
    pathname === href || pathname?.startsWith(href + "/");

  return (
    <nav data-cta="nav" className="sticky top-0 z-[100] border-b border-rule/100 bg-bg">
      <div className="flex items-center justify-between px-6 py-4 md:px-[60px] md:py-5 lg:px-6 xl:px-[60px]">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src={logo}
            alt="Simpleworks Consulting logo"
            height={38}
            className="h-[34px] w-auto md:h-[38px]"
            priority
          />
          <span className="whitespace-nowrap text-[14px] font-bold tracking-[0.01em] md:text-[15px]">
            Simpleworks <span className="text-red">Consulting</span>
          </span>
        </Link>

        {/* Desktop links */}
        {/* Desktop menu from 1024px; tablets use the hamburger menu (the full menu
            overflowed by about 49px at 768px). smaller gap and side padding below 1280px fit the "WhatsApp Premraj" button. */}
        <ul className="hidden list-none items-center whitespace-nowrap lg:flex lg:gap-3.5 xl:gap-8">
          {links.map((link) => {
            const active = isActive(link.href);
            if (link.href === "/services") {
              return (
                <li
                  key={link.href}
                  ref={svcRef}
                  className="relative flex items-center"
                  onMouseEnter={() => setSvcOpen(true)}
                  onMouseLeave={() => setSvcOpen(false)}
                >
                  <Link
                    href={link.href}
                    onClick={() => setSvcOpen(false)}
                    className={`text-[13px] tracking-wide-2 transition-colors hover:text-red ${
                      active ? "text-red" : "text-mid"
                    }`}
                  >
                    {link.label}
                  </Link>
                  <button
                    ref={svcBtnRef}
                    type="button"
                    aria-label="Services menu"
                    aria-expanded={svcOpen}
                    aria-controls={panelId}
                    onClick={() => setSvcOpen((o) => !o)}
                    className="flex h-8 w-6 items-center justify-center text-mid transition-colors hover:text-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <Chevron open={svcOpen} />
                  </button>
                  <div
                    id={panelId}
                    style={{ left: shift, width: PANEL_WIDTH }}
                    className={`absolute top-full z-[110] pt-6 ${svcOpen ? "block" : "hidden"}`}
                  >
                    <div className="grid grid-cols-2 border border-[#E1E1E1] bg-bg">
                      {serviceGroups.map((group, gi) => (
                        <div
                          key={group.label}
                          className={`px-6 pb-3 pt-5 ${gi === 0 ? "border-r border-[#E1E1E1]" : ""}`}
                        >
                          <p className="mb-2 text-[11px] uppercase tracking-wide-6 text-light">
                            {group.label}
                          </p>
                          <ul className="list-none">
                            {group.items.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={() => setSvcOpen(false)}
                                  className="group block whitespace-normal py-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                >
                                  <span className="block text-[16px] font-bold leading-snug text-ink transition-colors group-hover:text-red">
                                    {item.label}
                                  </span>
                                  <span className="mt-0.5 block text-[13px] leading-snug text-[#5F5F5F]">
                                    {item.line}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className="col-span-2 border-t border-[#E1E1E1] px-6 py-3">
                        <Link
                          href="/services"
                          onClick={() => setSvcOpen(false)}
                          className="text-[14px] font-bold text-ink transition-colors hover:text-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        >
                          All services →
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            }
            return (
              <li
                key={link.href}
                className={"lgOnly" in link && link.lgOnly ? "hidden lg:block" : undefined}
              >
                <Link
                  href={link.href}
                  className={`text-[13px] tracking-wide-2 transition-colors hover:text-red ${
                    active ? "text-red" : "text-mid"
                  }`}
                >
                  {"shortLabel" in link && link.shortLabel ? (
                    <>
                      <span className="xl:hidden">{link.shortLabel}</span>
                      <span className="hidden xl:inline">{link.label}</span>
                    </>
                  ) : (
                    link.label
                  )}
                </Link>
              </li>
            );
          })}
          <li>
            <WhatsAppButton pageName={pageName} dataCta="nav" />
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center text-ink lg:hidden"
        >
          {open ? (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-rule bg-bg px-6 py-5 lg:hidden">
          <ul className="flex list-none flex-col gap-4">
            {links.map((link) => {
              const active = isActive(link.href);
              if (link.href === "/services") {
                return (
                  <li key={link.href}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`flex min-h-[44px] flex-1 items-center text-[15px] tracking-wide-2 transition-colors hover:text-red ${
                          active ? "text-red" : "text-ink"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Services menu"
                        aria-expanded={mSvcOpen}
                        aria-controls={mPanelId}
                        onClick={() => setMSvcOpen((o) => !o)}
                        className="flex h-11 w-11 items-center justify-center text-ink"
                      >
                        <Chevron open={mSvcOpen} />
                      </button>
                    </div>
                    <div id={mPanelId} className={mSvcOpen ? "block" : "hidden"}>
                      {serviceGroups.map((group) => (
                        <div key={group.label} className="pt-2">
                          <p className="text-[11px] uppercase tracking-wide-6 text-light">
                            {group.label}
                          </p>
                          <ul className="list-none">
                            {group.items.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpen(false)}
                                  className="block min-h-[44px] py-2"
                                >
                                  <span className="block text-[16px] font-bold leading-snug text-ink">
                                    {item.label}
                                  </span>
                                  <span className="block text-[13px] leading-snug text-[#5F5F5F]">
                                    {item.line}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link
                        href="/services"
                        onClick={() => setOpen(false)}
                        className="flex min-h-[44px] items-center border-t border-rule text-[14px] font-bold text-ink"
                      >
                        All services →
                      </Link>
                    </div>
                  </li>
                );
              }
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block text-[15px] tracking-wide-2 transition-colors hover:text-red ${
                      active ? "text-red" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2" onClick={() => setOpen(false)}>
              <WhatsAppButton pageName={pageName} dataCta="nav" />
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
