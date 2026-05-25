import { Check } from "lucide-react";
import FadeUp from "./FadeUp";

const features = [
  "Unlimited client reports",
  "Google Analytics 4 + Search Console",
  "AI-generated narrative insights",
  "White-label PDF + email delivery",
  "14-day free trial, no card required",
  "Cancel anytime",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6" style={{ background: "var(--bg-elevated)" }}>
      <div className="max-w-5xl mx-auto">
        <FadeUp>
          <p className="text-[13px] uppercase tracking-[0.12em] text-[--ink-faint] mb-4">
            Pricing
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
            One plan. Unlimited clients.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div
            className="max-w-[440px] mx-auto rounded-sm p-10"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
            }}
          >
            <p className="text-[13px] uppercase tracking-[0.12em] text-[--accent] font-medium mb-5">
              Founding Member
            </p>

            <div className="flex items-baseline gap-3 mb-2">
              <span
                className="text-[--ink] leading-none"
                style={{
                  fontFamily: "var(--font-instrument-serif)",
                  fontSize: "clamp(56px, 8vw, 80px)",
                }}
              >
                $14.50
              </span>
              <div className="flex flex-col">
                <span className="text-[18px] text-[--ink-muted] line-through">$29</span>
                <span className="text-[14px] text-[--ink-muted]">/month</span>
              </div>
            </div>

            <p className="text-[14px] text-[--ink-muted] mb-8">
              Locked in for life. First 50 customers only.
            </p>

            <div className="h-px mb-8" style={{ background: "var(--border)" }} />

            <ul className="flex flex-col gap-3 mb-10">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[15px] text-[--ink]">
                  <Check size={16} className="text-[--accent] shrink-0" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className="block w-full text-center py-3.5 text-[16px] font-medium text-white rounded-[6px] transition-all duration-150"
              style={{
                background: "var(--accent)",
                boxShadow:
                  "0 1px 0 rgba(0,0,0,0.1), 0 4px 12px rgba(255,92,31,0.25)",
              }}
            >
              Join the Waitlist
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
