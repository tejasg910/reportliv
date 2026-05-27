"use client";

import { motion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

function ReportMockup() {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="hidden lg:block w-[340px] shrink-0"
      style={{ transform: "rotate(-2deg)" }}
    >
      <div
        className="bg-white rounded-sm p-8"
        style={{ border: "1px solid rgba(26,26,26,0.15)" }}
      >
        <p
          className="text-[11px] uppercase tracking-[0.12em] text-[--ink-faint] mb-5"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          Monthly Report — April 2026
        </p>
        <h3
          className="text-[22px] text-[--ink] mb-4 leading-snug"
          style={{ fontFamily: "var(--font-instrument-serif)" }}
        >
          Client: Acme Coffee Co.
        </h3>
        <p
          className="text-[13px] italic text-[--ink-muted] leading-relaxed mb-6 border-l-2 border-[--accent] pl-3"
        >
          "Organic traffic grew 34% MoM, driven primarily by improved rankings
          for 'specialty coffee subscription' (now position 4, up from 11).
          Recommend doubling content investment on subscription-related
          keywords."
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Sessions", value: "12,847", change: "+34%" },
            { label: "Conversions", value: "284", change: "+18%" },
            { label: "Revenue", value: "$8,420", change: "+22%" },
            { label: "Avg. Position", value: "8.2", change: "+2.1" },
          ].map((m) => (
            <div
              key={m.label}
              className="p-3 rounded-sm"
              style={{ background: "#F5F4EE", border: "1px solid rgba(26,26,26,0.08)" }}
            >
              <p className="text-[11px] text-[--ink-faint] mb-1">{m.label}</p>
              <p className="text-[15px] font-medium text-[--ink]">{m.value}</p>
              <p className="text-[11px] text-emerald-600 font-medium">{m.change}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto flex items-center gap-16">
        {/* Left content */}
        <motion.div
          className="flex-1 min-w-0"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={item}
            className="text-[13px] uppercase tracking-[0.12em] text-[--ink-faint] mb-6"
          >
            Now in Private Beta — 100 Spots
          </motion.p>

          <motion.h1
            variants={item}
            className="text-[--ink] mb-6 leading-[1.02] tracking-[-0.02em]"
            style={{
              fontFamily: "var(--font-instrument-serif)",
              fontSize: "clamp(48px, 7vw, 92px)",
            }}
          >
            Stop the Sunday{" "}
            <span style={{ color: "var(--accent)" }}>screenshot</span>
            <br />marathon.
          </motion.h1>

          <motion.p
            variants={item}
            className="text-[20px] text-[--ink-muted] leading-[1.5] mb-8 max-w-[540px]"
          >
            Reportiv pulls your client data from GA4, Search Console, Google Ads, and Meta Ads — then writes a branded monthly report with AI insights. Unlimited clients. $29/mo flat. No per-client pricing climbing past $600/month.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
            <a
              href="#waitlist"
              className="inline-flex items-center px-7 py-3.5 text-[16px] font-medium text-white rounded-[6px] transition-all duration-150"
              style={{
                background: "var(--accent)",
                boxShadow:
                  "0 1px 0 rgba(0,0,0,0.1), 0 4px 12px rgba(255,92,31,0.25)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "var(--accent-dark)";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-1px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 1px 0 rgba(0,0,0,0.15), 0 8px 20px rgba(255,92,31,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "var(--accent)";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 1px 0 rgba(0,0,0,0.1), 0 4px 12px rgba(255,92,31,0.25)";
              }}
            >
              Join the Waitlist
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-[15px] text-[--ink-muted] link-underline hover:text-[--ink] transition-colors"
            >
              See a sample report
              <ArrowRight size={15} />
            </a>
          </motion.div>

          <motion.p
            variants={item}
            className="text-[13px] text-[--ink-faint]"
          >
            No credit card · Founding members lock in $14.50/mo for life
          </motion.p>
        </motion.div>

        {/* Right: report mockup */}
        <ReportMockup />
      </div>
    </section>
  );
}
