# Repository Guide

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run lint     # ESLint
npm run start    # Serve production build
```

There is no dedicated test suite.

## Environment

Local development expects `.env.local` with:

```bash
NEXT_PUBLIC_TURNSTILE_SITE_KEY=""   # Cloudflare test key, always passes
TURNSTILE_SECRET_KEY=<secret>
```

Production Vercel env vars use the real Cloudflare Turnstile site key.

## Content and i18n

`lib/content.ts` is the English source of truth for personal info, skills, experience,
projects, education, and certifications. `ProjectSlug` is each project's stable
cross-language key. `projectMedia` contains shared app icons at
`public/projects/<slug>/icon.jpg` (512×512).

`lib/translations.ts` contains the four UI/content locales: `en`, `ar`, `ja`, and `de`.
Update `lib/content.ts` first, then mirror translated project content in every locale.
`lib/i18n.tsx` provides `LangProvider` and `useLang()`; `lib/useContent.ts` returns
the active translation block. The root layout's `beforeInteractive` script restores
the saved language and `html[lang]` / `html[dir]` before first paint.

## Design system and motion

Matte Charcoal dark tokens (`#09090b`) and Warm Alabaster light tokens live in
`app/globals.css`. `.surface-card` is reserved for interactive cards; use
`.surface-panel` for static containers. About, Education, and Certifications use
ruled editorial lists. The `light` and `dark` custom variants, base styles, and
print styles are defined there. Typography uses Bricolage Grotesque, DM Sans, IBM
Plex Mono, and IBM Plex Sans Arabic.

`ThemeProvider` uses `next-themes`; `ThemeToggle` offers System / Light / Dark and
defaults to System. `MotionProvider` wraps `MotionConfig reducedMotion="user"`.
Prefer transform/opacity-only motion and shared primitives (`Reveal`, `Stagger`,
`MaskReveal`, `Magnetic`). `revealViewport` uses `amount: "some"`. Never key
`whileInView` or `<Stagger>` list children by translated strings; use stable IDs.

## Interactive chrome

`app/layout.tsx` mounts one `CommandPalette` and `ResumeModal`. The palette opens
with ⌘K / Ctrl+K and searches sections, projects, quick actions, and preferences.
The resume modal previews the PDF on desktop and opens it directly on mobile.
`lib/events.ts` exports `openCommandPalette`, `openResumePreview`, and
`openProjectCaseStudy`; project sheets sync shareable `/?project=<slug>` deep links.

## Contact form

Flow: `components/sections/contact.tsx` → `app/actions/contact.ts` → Cloudflare
Turnstile `siteverify` → Google Forms.

`lib/contact-form.ts` owns `CONTACT_LIMITS`, `createContactSchema`, and the localized
Zod validation. Client field errors and validity are derived from the schema.
Turnstile mounts after the theme resolves while its container reserves space. Native
HTML `required` attributes are intentionally absent.

## Site URL, SEO, and telemetry

`lib/site.ts` exports `siteUrl`, shared by metadata, `app/sitemap.ts`,
`app/robots.ts`, and the Person, WebSite, and SoftwareApplication JSON-LD. The site
uses `@vercel/analytics` and `@vercel/speed-insights`.

## Styling and deployment

This project uses Tailwind CSS v4 and CSS custom properties for design tokens.
Scrolling is native; nav scrolled state and the top progress bar use
`lib/use-window-scroll.ts`. Print styling is maintained in `app/globals.css`.

`main` is production on Vercel. Feature branches create preview deployments.
