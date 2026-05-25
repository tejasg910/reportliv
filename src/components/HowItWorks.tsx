import FadeUp from "./FadeUp";

const steps = [
  {
    num: "01",
    title: "Connect your client's accounts",
    body: "Secure OAuth with Google Analytics 4 and Search Console. Takes 30 seconds per client.",
  },
  {
    num: "02",
    title: 'Click "Generate Report"',
    body: "We pull last month's data, run it through Claude, and write a narrative-first report in your agency's voice.",
  },
  {
    num: "03",
    title: "White-label and send",
    body: "Download as PDF or email directly to your client. Your logo, your colors, your name on every page.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-5xl mx-auto">
        <FadeUp>
          <p className="text-[13px] uppercase tracking-[0.12em] text-[--ink-faint] mb-4">
            How It Works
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
            Three steps. One report.
            <br />Done in 60 seconds.
          </h2>
        </FadeUp>

        <div className="flex flex-col gap-12">
          {steps.map(({ num, title, body }, i) => (
            <FadeUp key={num} delay={i * 0.08}>
              <div className="flex items-start gap-8 md:gap-12">
                <span
                  className="shrink-0 leading-none"
                  style={{
                    fontFamily: "var(--font-instrument-serif)",
                    fontSize: "clamp(48px, 6vw, 72px)",
                    color: "var(--accent)",
                    lineHeight: 1,
                  }}
                >
                  {num}
                </span>
                <div className="pt-2">
                  <h3 className="text-[20px] font-medium text-[--ink] mb-2">
                    {title}
                  </h3>
                  <p className="text-[16px] text-[--ink-muted] leading-[1.6] max-w-[520px]">
                    {body}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
