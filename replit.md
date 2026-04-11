# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### CORAJE Marketing Website (`artifacts/coraje`)
Italian-language single-page marketing website for Jessica Roccia's Digital Marketing & Lead Generation consultancy.
- **Framework**: React + Vite + Tailwind CSS v4
- **Sections**: Home (Hero), Chi è CORAJE, Perché CoraJE? (Story), Servizi (B2B/B2C toggle), Case Study, Referenze, FAQ, Contatti
- **Brand palette**: charcoal `#2d3748`, magenta `#FF007A`, orange `#FF5E00`, purple `#9D00FF`
- **Font**: Plus Jakarta Sans (Google Fonts, `display=swap`)
- **Images**: WebP with PNG fallback via `<picture>` elements
- **Performance**: Canvas starfield disabled on mobile, `content-visibility: auto` on below-fold sections, lazy-loaded chunks
- **Contact form**: POSTs to `/api/email/contact` → API server sends via nodemailer (requires `SMTP_USER` + `SMTP_PASS` env vars)

### API Server (`artifacts/api-server`)
Express 5 API server on port 8080.
- `POST /api/email/contact` — sends contact form emails via nodemailer (SMTP)
- `GET /api/health` — health check
- Env vars needed: `SMTP_USER`, `SMTP_PASS`, optionally `SMTP_HOST` (default: smtp.gmail.com), `SMTP_PORT` (default: 587)

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
