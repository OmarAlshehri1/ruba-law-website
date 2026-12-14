# Ruba Law — project instructions

Owner/developer: Omar Alshehri, VelonWeb. This is a real client migration from https://ruba-law.com/.

## Current phase

Phase 04: the owner explicitly selects Almarai for all Arabic typography, symbol-only original R headers/menus, and a skippable 2–3 second first-entry architectural logo-drawing introduction. Preserve all approved layouts, imagery, palette and interactions. Authorizes accurate vector reconstruction from original artwork with geometry validation, licensed self-hosted fonts, local implementation/testing, artifacts in `../ruba-law-phase-04-final-visual-review`, and local commits. No alternative font proposal, whole-site redesign, SEO migration, push, deployment, WordPress/DNS or production changes. All routes remain noindex.

## Facts and assets

Original assets: `/Users/omaralshehri/All/Velonweb Websites/Ruba-law.com`. Read only. Never modify originals or commit confidential documents, raw photography, reference source code, reference fonts, or screenshots. Large local review artifacts belong outside this repository at `../ruba-law-phase-00-review` and `../ruba-law-phase-01-visual-review` / `../ruba-law-phase-01b-visual-review`. Phase 01 authorizes the optimized official monogram and one visibly captioned provisional client concept image in `public/`; original source assets remain outside Git.

Separate public website claims, visually observed evidence, proposals, and client-confirmed facts. Never invent team credentials, statistics, clients, testimonials, legal business names, or imagery. Existing images may be generated/rendered; authenticity needs confirmation. Obtain vector logo, approved bilingual naming, photo permissions, and font licenses before production use.

## Design

Leome & Partners is a primary reference for composition and motion, not a clone source. Preserve Ruba's own gold/black identity. No automatic 3D logo, PIONEERS reuse, glassmorphism, excessive rounded cards, gradients, pills, repetitive sections, hidden essential information, or stock legal clichés. Service titles and descriptions must be visible without hover; arrows may enhance but never gate content. Support touch, keyboard, reduced motion, and no-JavaScript reading.

## Bilingual engineering

Arabic default; English equivalent pages. Set `lang` and `dir` per locale. Use CSS logical properties, stable page identifiers for language switching, explicit canonical/hreflang pairs, and localized metadata, sitemap, labels, validation and errors. Keep phone/email direction LTR. Do not split Arabic text into animated characters.

Proposed stack: Next.js App Router, React, strict TypeScript, server-first rendering, tailored CSS/Tailwind, one justified motion library. Verify versions and peer ranges when implementation starts; current latest TypeScript conflicts with Next ESLint peers. Use optimized responsive images, licensed self-hosted fonts, scoped client components. Do not silently adopt latest versions.

## Validation and release

Future checks: lint, typecheck, focused unit/component tests, Playwright across Arabic/English, mobile, touch, keyboard and reduced motion; migration redirects; metadata; form delivery; production build and performance budgets. No forms submitted to the live WordPress site during research. Do not push or deploy without authorization. Do not alter global tool configurations or reinstall working tools.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
