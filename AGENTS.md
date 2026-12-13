# Ruba Law — project instructions

Owner/developer: Omar Alshehri, VelonWeb. This is a real client migration from https://ruba-law.com/.

## Current phase

Phase 00: discovery and proposals only. Read `docs/00-environment-audit.md` through `docs/07-wordpress-migration-inventory.md` before implementing. Creative direction is proposed, not approved. Do not scaffold, install dependencies, build the homepage, push, deploy, change DNS, or modify WordPress during this phase. Later explicit user authorization can advance the phase.

## Facts and assets

Original assets: `/Users/omaralshehri/All/Velonweb Websites/Ruba-law.com`. Read only. Never modify originals or commit confidential documents, raw photography, reference source code, reference fonts, or screenshots. Large local review artifacts belong outside this repository at `../ruba-law-phase-00-review`.

Separate public website claims, visually observed evidence, proposals, and client-confirmed facts. Never invent team credentials, statistics, clients, testimonials, legal business names, or imagery. Existing images may be generated/rendered; authenticity needs confirmation. Obtain vector logo, approved bilingual naming, photo permissions, and font licenses before production use.

## Design

Leome & Partners is a primary reference for composition and motion, not a clone source. Preserve Ruba's own gold/black identity. No automatic 3D logo, PIONEERS reuse, glassmorphism, excessive rounded cards, gradients, pills, repetitive sections, hidden essential information, or stock legal clichés. Service titles and descriptions must be visible without hover; arrows may enhance but never gate content. Support touch, keyboard, reduced motion, and no-JavaScript reading.

## Bilingual engineering

Arabic default; English equivalent pages. Set `lang` and `dir` per locale. Use CSS logical properties, stable page identifiers for language switching, explicit canonical/hreflang pairs, and localized metadata, sitemap, labels, validation and errors. Keep phone/email direction LTR. Do not split Arabic text into animated characters.

Proposed stack: Next.js App Router, React, strict TypeScript, server-first rendering, tailored CSS/Tailwind, one justified motion library. Verify versions and peer ranges when implementation starts; current latest TypeScript conflicts with Next ESLint peers. Use optimized responsive images, licensed self-hosted fonts, scoped client components. Do not silently adopt latest versions.

## Validation and release

Future checks: lint, typecheck, focused unit/component tests, Playwright across Arabic/English, mobile, touch, keyboard and reduced motion; migration redirects; metadata; form delivery; production build and performance budgets. No forms submitted to the live WordPress site during research. Do not push or deploy without authorization. Do not alter global tool configurations or reinstall working tools.
