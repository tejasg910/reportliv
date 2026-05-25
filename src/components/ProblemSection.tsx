import { Clock, DollarSign, BarChart3 } from "lucide-react";
import FadeUp from "./FadeUp";

const problems = [
  {
    Icon: Clock,
    title: "Manual data pulling",
    body: "You're screenshotting Google Analytics, copying into Slides, repeating for every client. Every month. Forever.",
  },
  {
    Icon: DollarSign,
    title: "Tools that punish growth",
    body: "AgencyAnalytics charges $79/mo for 5 clients. $379 for 20. You're paying more as you scale.",
  },
  {
    Icon: BarChart3,
    title: "Charts without context",
    body: "Your clients don't want a dashboard. They want to know what happened and what you're doing about it.",
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 px-6" style={{ background: "var(--bg-elevated)" }}>
      <div className="max-w-5xl mx-auto">
        <FadeUp>
          <p className="text-[13px] uppercase tracking-[0.12em] text-[--ink-faint] mb-4">
            The Problem
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          <h2
            className="text-[--ink] mb-16 leading-[1.05]"
            style={{
              fontFamily: "var(--font-instrument-serif)",
              fontSize: "clamp(36px, 5vw, 56px)",
            }}
          >
            Reports shouldn&apos;t be the worst part
            <br />of running an agency.
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map(({ Icon, title, body }, i) => (
            <FadeUp key={title} delay={i * 0.08}>
              <div
                className="p-8 rounded-sm"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                }}
              >
                <Icon size={22} className="text-[--ink] mb-4" strokeWidth={1.5} />
                <h3 className="text-[20px] font-medium text-[--ink] mb-3">
                  {title}
                </h3>
                <p className="text-[16px] text-[--ink-muted] leading-[1.6]">
                  {body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
