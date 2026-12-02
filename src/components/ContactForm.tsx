"use client";

import { useEffect, useRef, useState } from "react";
import { pushEvent } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";

const INTEREST_OPTIONS = [
  "Simple Diagnostic (half-day growth review)",
  "Simple Reset",
  "Simple Counsel",
  "Simple Advisory",
  "Not sure yet",
] as const;

const INTEREST_FROM_PARAM: Record<string, (typeof INTEREST_OPTIONS)[number]> = {
  "growth-review": "Simple Diagnostic (half-day growth review)",
  reset: "Simple Reset",
  counsel: "Simple Counsel",
  advisory: "Simple Advisory",
};

const REVENUE_OPTIONS = [
  "Below ₹2 crore",
  "₹2–10 crore",
  "₹10–50 crore",
  "₹50–200 crore",
  "Above ₹200 crore",
];

const MIN_ONE_THING = 20;

const fieldClass =
  "w-full rounded-[1px] border border-rule bg-warm px-4 py-[13px] font-serif text-[16px] text-ink outline-none transition-colors placeholder:text-light focus:border-ink focus:bg-white";
const labelClass = "text-[14px] font-bold text-ink";

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {optional && <span className="font-normal text-light"> (optional)</span>}
    </label>
  );
}

export default function ContactForm({
  formActionUrl,
  pageName,
  source = "contact",
  linkLocation = "contact",
}: {
  formActionUrl: string;
  /** Page name for the WhatsApp message; null uses the fallback. */
  pageName: string | null;
  /** Which page the form sits on; sent to Formspree as a hidden field. */
  source?: string;
  /** Sent as link_location on the generate_lead event. */
  linkLocation?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [interest, setInterest] = useState<string>("Not sure yet");
  const [interestParam, setInterestParam] = useState("");
  const [sourcePage, setSourcePage] = useState("");
  const [oneThingError, setOneThingError] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  // The success message is much shorter than the form it replaces. Without
  // this, the viewport is left where the submit button was, over blank space.
  useEffect(() => {
    if (status !== "success") return;
    const el = successRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.focus({ preventScroll: true });
  }, [status]);

  // Query string and referrer only exist in the browser, so they are read after mount.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("interest") ?? "";
    setInterestParam(param);
    setInterest(INTEREST_FROM_PARAM[param] ?? "Not sure yet");
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (param) {
      // Wait a tick so the browser's own scroll restoration doesn't undo this.
      timer = setTimeout(
        () => document.getElementById("form")?.scrollIntoView(),
        150
      );
    }
    try {
      if (document.referrer) {
        const ref = new URL(document.referrer);
        if (ref.origin === window.location.origin) setSourcePage(ref.pathname);
      }
    } catch {
      /* no usable referrer */
    }
    return () => clearTimeout(timer);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (String(data.get("one_thing") ?? "").trim().length < MIN_ONE_THING) {
      setOneThingError(true);
      document.getElementById("one_thing")?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(formActionUrl, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        pushEvent({
          event: "generate_lead",
          page_path: window.location.pathname,
          link_location: linkLocation,
          source_page: sourcePage,
          interest: String(data.get("interest") ?? ""),
          revenue_band: String(data.get("revenue") ?? ""),
        });
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border-l-2 border-red py-2 pl-6 outline-none"
      >
        <h3 className="mb-3 text-[20px] font-bold leading-[1.3] text-ink md:text-[24px]">
          Thank you. Your note has reached Premraj.
        </h3>
        <p className="text-[16px] leading-[1.78] text-mid md:text-[17px]">
          Premraj will reply personally within one business day.
        </p>
        <p className="mt-4 text-[15px] leading-[1.7] text-light">
          Need to talk sooner?{" "}
          <WhatsAppButton pageName={pageName} dataCta="contact-form-success" />
          .
        </p>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      {/* Honeypot */}
      <input
        type="text"
        name="_gotcha"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      <p className="border-l-2 border-red pl-5 text-[16px] leading-[1.78] text-mid md:text-[17px]">
        Simpleworks works with founder-led businesses with ₹10–200 crore in
        revenue.
      </p>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Your name</Label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company">Business name</Label>
          <input
            id="company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91"
            autoComplete="tel"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" optional>
            Email
          </Label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="revenue">Annual revenue</Label>
          <select
            id="revenue"
            name="revenue"
            required
            defaultValue=""
            className={fieldClass}
          >
            <option value="">Choose one</option>
            {REVENUE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="interest">What are you interested in?</Label>
          <select
            id="interest"
            name="interest"
            required
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className={fieldClass}
          >
            {INTEREST_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <Label htmlFor="one_thing">
            What&rsquo;s the one thing you&rsquo;d most like to fix?
          </Label>
          <textarea
            id="one_thing"
            name="one_thing"
            rows={4}
            placeholder="For example: sales have been flat for two years and dealers are pushing back on price."
            aria-invalid={oneThingError}
            aria-describedby={oneThingError ? "one_thing_error" : undefined}
            onChange={(e) => {
              if (oneThingError && e.target.value.trim().length >= MIN_ONE_THING) {
                setOneThingError(false);
              }
            }}
            className={`${fieldClass} resize-y`}
          />
          {oneThingError && (
            <p id="one_thing_error" className="text-[14px] text-red">
              A sentence or two is enough.
            </p>
          )}
        </div>
      </div>

      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="source_page" value={sourcePage} />
      <input type="hidden" name="interest_param" value={interestParam} />

      {status === "error" && (
        <p className="text-[14px] text-red">
          That didn&rsquo;t send. Please try again, or{" "}
          <WhatsAppButton pageName={pageName} dataCta="contact-form-error" />
          .
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-block whitespace-nowrap rounded-[1px] border border-red bg-transparent px-9 py-[14px] font-serif text-[14px] text-red transition-colors hover:bg-red hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "submitting" ? "Sending…" : "Send to Premraj"}
        </button>
        <span className="text-[14px] text-light">Premraj replies personally.</span>
      </div>
    </form>
  );
}
