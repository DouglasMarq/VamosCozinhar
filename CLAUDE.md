# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager: **yarn** (yarn.lock committed). A Makefile wraps the yarn scripts.

- `yarn dev` — start Next.js dev server (port 3000)
- `yarn build` — production build
- `yarn start` — run production build
- `yarn lint` — ESLint (`next/core-web-vitals` + `next/typescript`)
- `yarn typecheck` — `tsc --noEmit`
- `yarn format` / `yarn format:check` — Prettier over `**/*.{js,jsx,ts,tsx,json,css,md}`
- `make app/prod/build` — runs `format:check` before `yarn build`

No test framework configured.

## Architecture

Next.js 15 App Router + React 19 frontend for a recipe site ("Vamos Cozinhar?"). UI = Ant Design v5 (`antd`) + Tailwind v4. Thin client: data/auth comes from an external backend at `NEXT_PUBLIC_API_BASE_URL` (defaults to `http://localhost:8080/v1`). Copy `.env.local.example` → `.env.local` to override.

### Data layer

- `lib/api.ts` — `API_BASE_URL`, `apiUrl(path)`, locale constants (`SUPPORTED_LOCALES` = `pt-BR`/`en-US`, `DEFAULT_LOCALE` = `pt-BR`, `LOCALE_COOKIE` = `locale`), and isomorphic `ApiClient` + `api` singleton. Every request automatically sends `Accept-Language`; client-side the class reads the `locale` cookie from `document.cookie`, falling back to `pt-BR`.
- `lib/api-server.ts` — `server-only`; `ServerApiClient extends ApiClient` that resolves `Accept-Language` from the server-side `locale` cookie (via `next/headers`) and injects `Authorization: Bearer <accessToken>` when called with `{ auth: true }`. Exports `serverApi`, `getServerLocale()`, `getAccessToken()`. Use this from server components / server actions.
- `lib/recipes.ts` — isomorphic `searchRecipes` (used by the client navbar search); takes optional `{ language }` to override locale. Server callers pass `language: await getServerLocale()`.
- `lib/recipes-server.ts` — `server-only`; `fetchRecipes`, `fetchRecipe`. Always `cache: 'no-store'` so pages render dynamically against live data.
- `lib/{comments,favorites,likes}.ts` — `server-only` fetchers using `serverApi` with `auth: true`.
- `types/recipe.ts` — shared `Recipe` / `RecipeIngredient` types.
- `app/actions/{auth,register}.ts` — `'use server'` actions that POST to backend via `serverApi` and set httpOnly `accessToken` / `refreshToken` cookies on login.

When adding a new backend call, do NOT call `fetch` directly: use `serverApi` (server) or `api` (client). This keeps `Accept-Language`, `Authorization`, and JSON body handling centralized.

### Server vs. client component split

Pages fetch on the server; antd UI lives in client components. When you add a new page:

- Page itself is a server component (supports `async`, can read cookies, can fetch via `lib/`).
- If it needs antd components (anything with hooks — Card, Form, List, Skeleton, Alert, Empty, Result), extract the antd-heavy UI into a sibling `'use client'` component and pass server-fetched data as props.
- Plain HTML + Tailwind is preferred in server components for simple states (empty/error/skeleton/404) to avoid client boundaries for no reason.

Examples:

- `app/page.tsx` (server) fetches + groups recipes, renders `<RecipeSection>` (server) which renders `<RecipeCard>` (client).
- `app/(public)/receitas/[id]/page.tsx` (server) fetches recipe and hands it to `<RecipeDetail>` (client).
- `app/loading.tsx` and `app/(public)/receitas/[id]/not-found.tsx` use plain Tailwind — no antd.

### Route groups and auth flow

- `app/(public)/` — `login`, `register`, `receitas/[id]` (route groups don't affect URLs).
- `app/(private)/dashboard/` — logged-in area.
- `app/page.tsx` — public home listing recipes by difficulty 1–5.

Auth is enforced by `middleware.ts` at the root. `publicRoutes` is the source of truth:

- `/`, `/login`, `/register` and `/receitas/*` are public.
- `/login` and `/register` carry `whenAuthenticated: 'redirect'` → logged-in users bounce to `/dashboard`.
- Any other path redirects unauthenticated users to `/login` (`REDIRECT_WHEN_NOT_AUTHENTICATED`).
- Wildcard `/receitas/*` matches any path starting with `/receitas/`.

Matcher excludes `api`, `_next/static`, `_next/image`, `favicon.ico`, `sitemap.xml`, `robots.txt`.

### Theme / app shell

- `app/layout.tsx` wraps everything in `AntdRegistry` (SSR style extraction) + `@ant-design/v5-patch-for-react-19` + `ThemeProvider`.
- `ThemeProvider` (`app/components/themes/themeProvider.tsx`) persists `light`/`dark` in `localStorage`, sets `document.documentElement.dataset.theme`, and switches antd's `darkAlgorithm`/`defaultAlgorithm`. Brand primary color lives here (`colorPrimary: '#f59e0b'`).
- Tailwind v4 dark mode is wired via `@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *))` in `globals.css`. Use `dark:` utility classes freely.
- `SiteHeader` (server, reads cookies to show "Entrar" vs "Minha área") is rendered inside `SiteHeaderWrapper` (client) which hides it on `/login` and `/register`.

### Conventions

- Path alias: `@/*` → repo root (tsconfig).
- Prettier: single quotes, 2-space tabs, semi, `arrowParens: 'avoid'`, `trailingComma: 'es5'`, `printWidth: 80`, LF line endings.
- Copy in pt-BR.
- Brand accent color = amber-500 (`#f59e0b`).
- `next.config.ts` allows `https://**` and `http://localhost` for `next/image`. Server Actions `bodySizeLimit: 64mb`.
