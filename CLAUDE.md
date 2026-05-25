# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Turbopack, outputs to .next/dev)
npm run build    # production build (Turbopack)
npm run start    # start production server
npm run lint     # run ESLint directly (next lint is removed in v16)
```

No test runner is configured yet.

## Architecture

Next.js 16.2.6 / React 19.2.4 / Tailwind CSS v4 / TypeScript 5. App Router only (`src/app/`). React Compiler enabled (`reactCompiler: true` in `next.config.ts`) — no manual `useMemo`/`useCallback` needed. ESLint uses flat config (`eslint.config.mjs`).

Path alias `@/*` maps to `src/*` (see `tsconfig.json`).

## Next.js 16 breaking changes

**Async Request APIs** — `cookies()`, `headers()`, `draftMode()`, `params`, and `searchParams` are now fully async. Always `await` them. Use `npx next typegen` to generate `PageProps`/`LayoutProps`/`RouteContext` helpers.

```tsx
export default async function Page(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params
}
```

**`middleware.ts` → `proxy.ts`** — The middleware file convention is deprecated. Rename to `proxy.ts` and rename the export to `proxy`. The `proxy` runtime is Node.js only; `edge` runtime is not supported in `proxy`.

**Turbopack is default** — No `--turbopack` flag needed. Use `--webpack` to opt out. Sass tilde (`~`) imports are not supported by Turbopack; use bare imports instead.

**`revalidateTag` requires second arg** — `revalidateTag('key', 'max')`. Use `updateTag` in Server Actions for immediate read-your-writes semantics.

**`cacheLife`/`cacheTag` stable** — Import without `unstable_` prefix.

**Parallel routes** — All `@slot` directories require an explicit `default.js`; builds fail without it.

**`next build` no longer lints** — Run `npm run lint` separately.

**Removed**: `next lint` CLI command, `serverRuntimeConfig`/`publicRuntimeConfig` (use env vars), `next/legacy/image` (use `next/image`), `images.domains` (use `images.remotePatterns`), AMP APIs.

**`devIndicators`** — Options `appIsrStatus`, `buildActivity`, `buildActivityPosition` removed.

**Dev output dir** — Dev server writes to `.next/dev`; production build writes to `.next`.
