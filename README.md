# Reportiv

Landing page for Reportiv — a micro-SaaS that auto-generates monthly client reports for small marketing agencies. Single-page waitlist site built with Next.js 16, Tailwind CSS v4, and Framer Motion.

## Setup

```
npm install
cp .env.local.example .env.local
# Add your Formspree endpoint to .env.local
npm run dev
```

## How to get a Formspree endpoint

1. Go to [formspree.io](https://formspree.io) and sign up (free)
2. Click **New Form**
3. Name it **Reportiv Waitlist**
4. Copy the endpoint URL — looks like `https://formspree.io/f/xxxxxx`
5. Paste into `.env.local` as:
   ```
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxx
   ```

## Deploy to Vercel

1. Push repo to GitHub
2. Import to Vercel at [vercel.com/new](https://vercel.com/new)
3. Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` env var in **Project Settings → Environment Variables**
4. Deploy
