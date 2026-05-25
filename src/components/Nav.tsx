"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#FAFAF7] border-b border-[rgba(26,26,26,0.12)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1">
          <span className="text-[--accent] text-xl leading-none select-none">✦</span>
          <span
            className="text-[22px] font-normal text-[--ink]"
            style={{ fontFamily: "var(--font-instrument-serif)" }}
          >
            Reportiv
          </span>
        </a>

        {/* Links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#how-it-works"
            className="text-[15px] text-[--ink-muted] link-underline hover:text-[--ink] transition-colors"
          >
            How it works
          </a>
          <a
            href="#pricing"
            className="text-[15px] text-[--ink-muted] link-underline hover:text-[--ink] transition-colors"
          >
            Pricing
          </a>
          <a
            href="#waitlist"
            className="inline-flex items-center px-5 py-2.5 text-[15px] font-medium text-white rounded-[6px] transition-all duration-150"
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
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "var(--accent)";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(0)";
            }}
          >
            Join Waitlist
          </a>
        </div>

        {/* Mobile: only CTA */}
        <div className="md:hidden">
          <a
            href="#waitlist"
            className="inline-flex items-center px-4 py-2 text-[14px] font-medium text-white rounded-[6px]"
            style={{
              background: "var(--accent)",
              boxShadow:
                "0 1px 0 rgba(0,0,0,0.1), 0 4px 12px rgba(255,92,31,0.25)",
            }}
          >
            Join Waitlist
          </a>
        </div>
      </div>
    </nav>
  );
}
