# ReportPilot — Landing Page Build Brief for Claude Code

## What you're building

A single-page marketing landing site for **ReportPilot** — a micro-SaaS that auto-generates monthly client reports for small marketing agencies. The goal of this page is a **waitlist email signup**. Nothing else. No login, no app, no pricing page links, no blog.

## Tech stack (use exactly this)

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Forms:** Formspree (form action posts to a Formspree endpoint — I'll paste the URL into an env variable after build)
- **Deploy target:** Vercel
- **Fonts:** Load via `next/font/google`
  - **Display:** `Instrument Serif` (used for headlines — gives editorial, premium feel that no generic SaaS uses)
  - **Body:** `Geist` (clean, readable, modern sans — paired with the serif creates contrast)
- **Icons:** `lucide-react`
- **Animation:** Framer Motion (`motion/react`) for staggered hero reveal only. Keep restrained.

## Project structure

```
/app
  /page.tsx         (the entire landing page)
  /layout.tsx       (root layout, fonts, metadata)
  /globals.css      (Tailwind + CSS variables)
/components
  /Hero.tsx
  /ProblemSection.tsx
  /HowItWorks.tsx
  /Pricing.tsx
  /FAQ.tsx
  /WaitlistForm.tsx
  /Footer.tsx
/public
  (logo svg if generated)
.env.local.example  (with NEXT_PUBLIC_FORMSPREE_ENDPOINT=)
README.md           (deploy instructions)
```

## Design direction — READ CAREFULLY

This is **NOT** a generic purple-gradient SaaS page. We're going for **"editorial confidence."** Think *The Browser Company*, *Linear's older site*, *Vercel*, *Stripe* — but with more personality.

### Aesthetic principles

1. **Off-white, not pure white.** Background `#FAFAF7` (warm paper feel), not `#FFFFFF`.
2. **One bold accent color**, used sparingly: `#FF5C1F` (a confident burnt orange). Used on CTAs, link underlines, the "12 hours" number callout. Everything else is grayscale.
3. **Serif headlines, sans body.** Instrument Serif large and confident for H1/H2. Geist for everything else.
4. **Asymmetric, generous whitespace.** Content max-width `680px` for prose sections, but the hero and "how it works" can break out wider with off-grid elements.
5. **No stock illustrations.** No 3D blobs. No purple gradient meshes. No "AI-generated hero image."
6. **Subtle texture:** Add a faint noise/grain overlay on the body background using SVG noise. ~3% opacity.
7. **Borders over shadows.** When containing elements, use thin 1px borders in `#1A1A1A` at 10-15% opacity. Avoid drop shadows except on the primary CTA button (a single tight shadow).

### Color tokens (in `globals.css` as CSS variables)

```css
:root {
  --bg: #FAFAF7;
  --bg-elevated: #F5F4EE;
  --ink: #1A1A1A;
  --ink-muted: #6B6B66;
  --ink-faint: #9E9E97;
  --accent: #FF5C1F;
  --accent-dark: #E54A0F;
  --border: rgba(26, 26, 26, 0.12);
}
```

### Typography scale

- H1 (hero headline): Instrument Serif, `clamp(48px, 7vw, 92px)`, line-height 1.02, tracking -0.02em
- H2 (section headlines): Instrument Serif, `clamp(36px, 5vw, 56px)`, line-height 1.05
- H3: Geist, 20px, weight 500
- Body large (hero subhead): Geist, 20px, line-height 1.5, color `--ink-muted`
- Body: Geist, 16px, line-height 1.6
- Eyebrow/labels: Geist, 13px, uppercase, tracking 0.12em, color `--ink-faint`

### Buttons

- **Primary CTA:** Background `--accent`, text white, padding `14px 28px`, font-weight 500, border-radius 6px, subtle shadow `0 1px 0 rgba(0,0,0,0.1), 0 4px 12px rgba(255,92,31,0.25)`. Hover: background shifts to `--accent-dark`, translateY(-1px), shadow deepens.
- **Secondary:** Transparent background, 1px border `--border`, text `--ink`. Hover: background `--bg-elevated`.

---

## Page content (use this exact copy — DO NOT rewrite it)

### Top nav (sticky, transparent until scrolled, then off-white with bottom border)

- Left: Logo wordmark **"ReportPilot"** in Instrument Serif, 22px, weight 400. Small orange dot or asterisk before the word as visual mark.
- Right: Two links — "How it works", "Pricing" (scroll to sections) + primary button **"Join Waitlist"** (scrolls to form)

### Hero section

**Eyebrow (small uppercase label above headline):**
NOW IN PRIVATE BETA — 100 SPOTS

**H1 headline (use a line break, accent color on "12 hours"):**
Stop spending **12 hours** a month
on client reports.

**Subhead (paragraph below headline, max-width 540px):**
ReportPilot pulls data from Google Analytics and Search Console, then writes a branded monthly report with AI-generated insights. Unlimited clients. $29/mo.

**Primary CTA button:** Join the Waitlist  
**Secondary link below button** (small, with arrow icon): See a sample report →

**Below buttons, tiny meta line in `--ink-faint`:**
No credit card · Founding members lock in $14.50/mo for life

**Right side of hero (desktop only — hidden on mobile):**
A simple "report mockup" rendered in pure CSS/HTML. Make it look like a paper document tilted slightly (-2deg rotation). White card, thin border, padding 32px. Inside it:
- Tiny eyebrow text "MONTHLY REPORT — APRIL 2026"
- Big serif title "Client: Acme Coffee Co."
- A 2-line "insight" paragraph in italic, e.g.:  
  *"Organic traffic grew 34% MoM, driven primarily by improved rankings for 'specialty coffee subscription' (now position 4, up from 11). Recommend doubling content investment on subscription-related keywords."*
- A simple text-only metrics grid (4 cells): "Sessions 12,847 / +34%", "Conversions 284 / +18%", "Revenue $8,420 / +22%", "Avg. Position 8.2 / +2.1"

Make this mockup feel like a real document, not a UI screenshot. That IS the differentiator — we don't sell dashboards, we sell documents.

### Problem section (below hero, on `--bg-elevated`)

**Eyebrow:** THE PROBLEM

**H2:** Reports shouldn't be the worst part of running an agency.

**Three columns (with simple lucide-react icons in `--ink`, not accent):**

1. **Icon: `Clock`**  
   **Manual data pulling**  
   You're screenshotting Google Analytics, copying into Slides, repeating for every client. Every month. Forever.

2. **Icon: `DollarSign`**  
   **Tools that punish growth**  
   AgencyAnalytics charges $79/mo for 5 clients. $379 for 20. You're paying more as you scale.

3. **Icon: `BarChart3`**  
   **Charts without context**  
   Your clients don't want a dashboard. They want to know what happened and what you're doing about it.

### How it works section

**Eyebrow:** HOW IT WORKS

**H2:** Three steps. One report. Done in 60 seconds.

**Three numbered steps (large serif numerals "01", "02", "03" in accent color, with text beside):**

**01 — Connect your client's accounts**  
Secure OAuth with Google Analytics 4 and Search Console. Takes 30 seconds per client.

**02 — Click "Generate Report"**  
We pull last month's data, run it through Claude, and write a narrative-first report in your agency's voice.

**03 — White-label and send**  
Download as PDF or email directly to your client. Your logo, your colors, your name on every page.

### Pricing section

**Eyebrow:** PRICING

**H2:** One plan. Unlimited clients.

**Single pricing card, centered, max-width 440px:**

- Top label (small, uppercase, in accent): FOUNDING MEMBER  
- Big price: **$14.50** in display serif, very large  
- Strikethrough next to it: ~~$29~~ /month  
- Subtext: Locked in for life. First 50 customers only.  
- Divider line  
- Checklist (use `Check` icon from lucide):
  - Unlimited client reports
  - Google Analytics 4 + Search Console
  - AI-generated narrative insights
  - White-label PDF + email delivery
  - 14-day free trial, no card required
  - Cancel anytime
- Bottom: Primary CTA "Join the Waitlist"

### FAQ section

**Eyebrow:** QUESTIONS

**H2:** Things you're probably wondering.

**Use a simple accordion (or just open `<details>` elements styled).** Five questions:

**Q: When does ReportPilot launch?**  
A: We're building the MVP now and onboarding founding members through June 2026. Join the waitlist to get early access.

**Q: What integrations are supported?**  
A: At launch: Google Analytics 4 and Google Search Console. Meta Ads, Google Ads, and LinkedIn Ads are on the roadmap — let us know which you need most.

**Q: Is it really unlimited clients?**  
A: Yes. No per-client pricing, no seat fees, no surprise bills. $29/mo flat (or $14.50 if you join as a founding member).

**Q: Can I white-label the reports?**  
A: Yes. Your logo, your colors, your domain on email delivery. Clients never see "ReportPilot" anywhere.

**Q: What happens after the founding member spots are gone?**  
A: Pricing returns to $29/mo for everyone else. Founding members keep $14.50/mo forever, even when we add features.

### Waitlist form section (the conversion section — make it stand out)

**Set this section apart visually.** Use a contained card or distinct background block (slightly darker `#F0EFE8` background, or invert to dark background with off-white text — your call, pick the one that creates a clear visual break).

**Eyebrow:** GET EARLY ACCESS

**H2:** Be one of the first 100.

**Subtext:** Founding members lock in $14.50/mo for life and shape what we build next. We'll email you when your spot is ready.

**Form fields (single row on desktop, stacked on mobile):**
- Email input (placeholder: "your@email.com", required)
- Optional second field: "Agency name" (placeholder: "Acme Marketing")
- Submit button: "Claim my spot"

**Below the form, tiny line:** No spam. No newsletter. One email when we launch.

**Form behavior:**
- Posts to `process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT`
- On success: replace form with a confirmation card — "You're in. Spot #XX reserved." (don't fake the number — say "Spot reserved. We'll email you when access opens.")
- On error: show error message below form in a red color, no toast/alert popup
- Client-side validation: valid email format required

### Footer

Minimal. Single row:
- Left: "© 2026 ReportPilot. Built in public." 
- Right: Three text links — "Twitter", "Email", "Privacy" (placeholder links, set to `#` for now)

Top border `--border`, padding `40px 0`, text size 14px, color `--ink-muted`.

---

## Animation requirements (keep restrained)

- **Hero entrance:** On page load, eyebrow fades in first, then headline (split by line, staggered), then subhead, then buttons. Total duration <1 second. Use Framer Motion.
- **Scroll reveals:** Section headlines fade up `y: 20 → 0` when entering viewport. Once. Don't animate on scroll back up.
- **Hover states:** Primary button gets the lift effect described above. Links get an underline that draws in from left.
- **Report mockup in hero:** Subtle floating animation — translateY oscillating ±4px over 6 seconds, infinite.

Do NOT add: parallax, custom cursors, page-loading screens, particle effects, gradient animations.

---

## Responsive behavior

- Mobile breakpoint: `< 768px`
- On mobile: hero stacks (text above, mockup hidden — or shown below at smaller scale)
- All sections center-align on mobile, generous vertical padding
- Font sizes scale down using `clamp()` as defined above
- Nav collapses — show logo + "Join Waitlist" button only, hide the section links

---

## SEO / metadata (in `layout.tsx`)

```ts
export const metadata = {
  title: "ReportPilot — Monthly client reports on autopilot for marketing agencies",
  description: "Auto-generated monthly client reports with AI-written insights. Unlimited clients. $29/mo. Built for solo agencies and small marketing teams.",
  openGraph: {
    title: "ReportPilot — Stop spending 12 hours a month on client reports",
    description: "AI-written, white-labeled monthly reports for marketing agencies. Unlimited clients. $29/mo.",
    type: "website",
  },
}
```

Add a favicon — a simple orange filled circle on off-white background. Just an SVG generated inline.

---

## README.md content

Include a README with:

1. **What this is** (one paragraph)
2. **Setup steps:**
   ```
   pnpm install
   cp .env.local.example .env.local
   # Add your Formspree endpoint to .env.local
   pnpm dev
   ```
3. **How to get a Formspree endpoint:**
   - Go to formspree.io, sign up free
   - Click "New Form"
   - Name it "ReportPilot Waitlist"
   - Copy the endpoint URL (looks like `https://formspree.io/f/xxxxxx`)
   - Paste into `.env.local` as `NEXT_PUBLIC_FORMSPREE_ENDPOINT=...`
4. **Deploy to Vercel:**
   - Push repo to GitHub
   - Import to Vercel
   - Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` env var in Vercel project settings
   - Deploy

---

## Hard rules — don't violate these

1. **Do not use Inter, Roboto, or system-ui fonts.** Use Instrument Serif + Geist as specified.
2. **Do not use purple gradients, blue gradients, or any "AI hero gradient."** The only color besides grayscale is the orange accent.
3. **Do not invent extra sections** (testimonials, logo cloud, blog, careers). The page is exactly: Hero → Problem → How it Works → Pricing → FAQ → Waitlist → Footer.
4. **Do not use stock images, 3D illustrations, or generated hero art.** The only visual is the CSS-built "report mockup" in the hero.
5. **Do not add a dark mode toggle.** Single light theme.
6. **Do not add cookie banners, GDPR popups, or chat widgets.** Bare page.
7. **Do not use placeholder Lorem Ipsum.** Use the exact copy provided above.

---

## Acceptance criteria (your finished site must)

- [ ] Look nothing like a generic Tailwind UI template
- [ ] Load in under 2 seconds
- [ ] Be fully responsive down to 375px wide
- [ ] Have the waitlist form successfully POST to Formspree (test with a real submission)
- [ ] Pass `pnpm build` with zero TypeScript errors
- [ ] Show the "report mockup" in the hero on desktop
- [ ] Use Instrument Serif for all H1/H2 headlines
- [ ] Use the exact copy provided — do not paraphrase

When done, run `pnpm dev` and confirm everything renders. Then output the deploy instructions in a final message.
