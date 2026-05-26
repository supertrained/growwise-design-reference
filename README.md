# Lily — Design Reference (sanitised mirror)

> **This is NOT the active production codebase.** It's a sanitised public mirror of the original Lily web app (`supertrained/growwise-garden-whisperer`, private) — created 2026-05-26 specifically so design tools (Google Stitch, Figma plugins, etc.) can read the actual canonical design system, components, and screen composition.

## What this repo is

- The earlier **Lovable / Vite / React / Tailwind** web version of Lily (formerly "GrowWise" — that name is dead; always spell **Lily** with one L)
- David Bassouto's recommended **"visual source of truth for UI direction"**
- The canonical **design tokens** (Outfit + Merriweather typography, Emerald primary + Stone secondary + Sky accent, off-white background, "Human Touch" asymmetric border radii) live in [`tailwind.config.ts`](tailwind.config.ts) and `src/index.css`
- The canonical **component library** built on `shadcn-ui` lives in [`src/components/`](src/components/)
- The canonical **screen composition** lives in [`src/pages/`](src/pages/)

## What this repo is NOT

- **Not the active production codebase.** The production codebase is `supertrained/lilly-native` (private) — a Kotlin Multiplatform rebuild (Jetpack Compose for Android, SwiftUI for iOS). The design language from this web app was carried into `lilly-native`'s `LillyTheme` (Compose) and `LillyColors` / `LillyTypography` (SwiftUI).
- **Not actively developed.** This is a frozen snapshot for design-reference purposes.
- **Not a deployment target.** A read-only Vercel deployment exists at https://growwise-garden-whisperer.vercel.app for visual reference; that's the same content rendered.

## Excluded from this mirror

To keep the mirror sanitised + design-focused, the following were stripped from the original private repo:

- `supabase/` — backend SQL migrations, RLS policies, schema (not visual design)
- `*.sql` files at root
- `.lovable/`, `.trae/`, `.vercel/` — dev-tool metadata
- `android/`, `ios/` — Capacitor native wrappers (irrelevant for design)
- Lock files (`bun.lockb`, `package-lock.json`) — not needed for design reading

## Stack

- Vite + TypeScript + React 18
- Tailwind CSS + tailwindcss-animate + @tailwindcss/typography
- shadcn-ui (Radix primitives + Tailwind)
- React Router, React Query, React Hook Form, Zod, Zustand
- Lucide icons + react-icons
- Supabase client (anon/publishable key, RLS-enforced — no service-role secrets in this repo)

## Notes on the hardcoded Supabase publishable key

`src/integrations/supabase/client.ts` contains a hardcoded `SUPABASE_PUBLISHABLE_KEY`. This is the **anon role** key, designed to be public — it's already in the deployed Vercel bundle visible to anyone visiting the live URL. Security is enforced via Supabase RLS, not by hiding this key. References Supabase project `odbeyblyjobnfsuzlwcj` (the legacy growwise database, separate from `lilly-native`'s active database `kwczpjshjekoymuecwce`).

## Provenance

- Original repo: `supertrained/growwise-garden-whisperer` (private)
- Lovable project: https://lovable.dev/projects/de4194c9-0fb7-4f7e-a557-5466103e0570
- Mirror created: 2026-05-26
- Purpose: design-tool input (Stitch / Figma / etc.)
- Owner / canonical decision authority: Josh Hill + Tom Meredith (Lily design + GTM brain at `supertrained/lily-app-design-and-gtm-brain`)
