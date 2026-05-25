"use client";

import { useState, FormEvent } from "react";
import FadeUp from "./FadeUp";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [agency, setAgency] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      setErrorMsg("Form endpoint not configured.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, agency }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(
          (data as { error?: string }).error || "Something went wrong. Please try again."
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section
      id="waitlist"
      className="py-24 px-6"
      style={{ background: "#F0EFE8" }}
    >
      <div className="max-w-[680px] mx-auto">
        <FadeUp>
          <p className="text-[13px] uppercase tracking-[0.12em] text-[--ink-faint] mb-4">
            Get Early Access
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          <h2
            className="text-[--ink] mb-4 leading-[1.05]"
            style={{
              fontFamily: "var(--font-instrument-serif)",
              fontSize: "clamp(36px, 5vw, 56px)",
            }}
          >
            Be one of the first 100.
          </h2>
        </FadeUp>
        <FadeUp delay={0.08}>
          <p className="text-[18px] text-[--ink-muted] leading-[1.5] mb-10">
            Founding members lock in $14.50/mo for life and shape what we build
            next. We&apos;ll email you when your spot is ready.
          </p>
        </FadeUp>

        {status === "success" ? (
          <FadeUp>
            <div
              className="p-8 rounded-sm"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
              }}
            >
              <p className="text-[22px] text-[--ink] font-medium mb-2">
                You&apos;re in.
              </p>
              <p className="text-[16px] text-[--ink-muted]">
                Spot reserved. We&apos;ll email you when access opens.
              </p>
            </div>
          </FadeUp>
        ) : (
          <FadeUp delay={0.1}>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 text-[15px] text-[--ink] rounded-[6px] outline-none transition-all"
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.border = "1px solid rgba(26,26,26,0.4)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.border = "1px solid var(--border)")
                  }
                />
                <input
                  type="text"
                  placeholder="Agency name"
                  value={agency}
                  onChange={(e) => setAgency(e.target.value)}
                  className="flex-1 px-4 py-3 text-[15px] text-[--ink] rounded-[6px] outline-none transition-all"
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.border = "1px solid rgba(26,26,26,0.4)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.border = "1px solid var(--border)")
                  }
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="shrink-0 px-6 py-3 text-[15px] font-medium text-white rounded-[6px] transition-all duration-150 disabled:opacity-70"
                  style={{
                    background: "var(--accent)",
                    boxShadow:
                      "0 1px 0 rgba(0,0,0,0.1), 0 4px 12px rgba(255,92,31,0.25)",
                  }}
                  onMouseEnter={(e) => {
                    if (status !== "loading") {
                      (e.currentTarget as HTMLElement).style.background =
                        "var(--accent-dark)";
                      (e.currentTarget as HTMLElement).style.transform =
                        "translateY(-1px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "var(--accent)";
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(0)";
                  }}
                >
                  {status === "loading" ? "Submitting…" : "Claim my spot"}
                </button>
              </div>

              {status === "error" && (
                <p className="text-[14px] text-red-600 mt-2">{errorMsg}</p>
              )}
            </form>

            <p className="text-[13px] text-[--ink-faint] mt-4">
              No spam. No newsletter. One email when we launch.
            </p>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
