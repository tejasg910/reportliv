export default function Footer() {
  return (
    <footer
      className="px-6 py-10"
      style={{ borderTop: "1px solid var(--border)", background: "var(--bg)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[14px] text-[--ink-muted]">
          © 2026 Reportiv. Built in public.
        </p>
        <div className="flex items-center gap-6">
          {["Twitter", "Email", "Privacy"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-[14px] text-[--ink-muted] link-underline hover:text-[--ink] transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
