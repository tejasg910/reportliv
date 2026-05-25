import FadeUp from "./FadeUp";

const faqs = [
  {
    q: "When does Reportiv launch?",
    a: "We're building the MVP now and onboarding founding members through June 2026. Join the waitlist to get early access.",
  },
  {
    q: "What integrations are supported?",
    a: "At launch: Google Analytics 4 and Google Search Console. Meta Ads, Google Ads, and LinkedIn Ads are on the roadmap — let us know which you need most.",
  },
  {
    q: "Is it really unlimited clients?",
    a: "Yes. No per-client pricing, no seat fees, no surprise bills. $29/mo flat (or $14.50 if you join as a founding member).",
  },
  {
    q: "Can I white-label the reports?",
    a: "Yes. Your logo, your colors, your domain on email delivery. Clients never see \"Reportiv\" anywhere.",
  },
  {
    q: "What happens after the founding member spots are gone?",
    a: "Pricing returns to $29/mo for everyone else. Founding members keep $14.50/mo forever, even when we add features.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-[680px] mx-auto">
        <FadeUp>
          <p className="text-[13px] uppercase tracking-[0.12em] text-[--ink-faint] mb-4">
            Questions
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          <h2
            className="text-[--ink] mb-12 leading-[1.05]"
            style={{
              fontFamily: "var(--font-instrument-serif)",
              fontSize: "clamp(36px, 5vw, 56px)",
            }}
          >
            Things you&apos;re probably wondering.
          </h2>
        </FadeUp>

        <div className="flex flex-col">
          {faqs.map(({ q, a }, i) => (
            <FadeUp key={q} delay={i * 0.05}>
              <details
                className="group border-t py-5"
                style={{ borderColor: "var(--border)" }}
              >
                <summary className="flex items-center justify-between gap-4 text-[17px] font-medium text-[--ink] select-none">
                  {q}
                  <span
                    className="shrink-0 text-[--ink-faint] text-xl leading-none transition-transform duration-200 group-open:rotate-45"
                    style={{ display: "inline-block" }}
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[16px] text-[--ink-muted] leading-[1.6]">
                  {a}
                </p>
              </details>
            </FadeUp>
          ))}
          <div className="border-t" style={{ borderColor: "var(--border)" }} />
        </div>
      </div>
    </section>
  );
}
