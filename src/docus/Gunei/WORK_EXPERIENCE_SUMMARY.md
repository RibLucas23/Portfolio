# Work Experience & Portfolio Summary

> **Confidentiality note:** All company names, client names, internal URLs, repository names, credentials, and proprietary business details have been intentionally omitted.

---

## 1. Tech Stack & Skills

### Frontend & Framework
- **Svelte 5** (Runes: `$state`, `$derived`, `$effect`)
- **SvelteKit 2** (SSR, Form Actions, `handleFetch` Server Hooks, Server-Side API Proxies)
- **TypeScript** (strict mode)
- **Vite 6**

### UI, Styling & UX
- **Tailwind CSS 4** (`@tailwindcss/vite`, `@tailwindcss/forms`, `@tailwindcss/typography`)
- **DaisyUI 5**
- **Iconify** (`@iconify/svelte`)
- **SweetAlert2** (wrapped in centralized modal/toast services)
- **Custom UI Component Library** & **Data Grid** integration (`@ag-grid-community/locale`)
- **QR Code Scanning** (`html5-qrcode`) for fiscal document capture (camera & file upload)

### Testing & Code Quality
- **Playwright** (E2E testing across Chromium/Firefox, auth setup, read-only/write suites, route mocking)
- **Vitest** (Unit testing)
- **svelte-check** (Static type & template checking)
- **ESLint 9** & **Prettier 3** (`prettier-plugin-svelte`, `prettier-plugin-tailwindcss`)
- **Husky** & **lint-staged** (pre-commit quality checks)
- **Custom Quality Gates** (lint & UI-pattern regression ceiling scripts)

### Runtime, Packaging & DevOps / CI-CD
- **Bun** (`svelte-adapter-bun`)
- **pnpm** (`10.x` package manager & lockfile management)
- **Docker** (containerized production builds)
- **GitHub Actions** (CI verification gates on PRs, automated staging & production deployments)

### Architecture & Patterns
- **Multi-Tenant (Multi-Company) Architecture** (company context isolation via cookies, SSR `invalidateAll()`, and request-level scoping)
- **Role-Based Access Control (RBAC)** (granular route- and action-level permissions: view, create, edit, delete)
- **BFF / Server-Side Proxy Pattern** (centralized auth token injection, token rotation, unified error mapping, and 401/403 handling)
- **Modular Domain Architecture** (Billing, Purchasing, Payment Orders, Treasury & Bank Reconciliation, Accounting & Fiscal Year Closing, Financial Reporting, RBAC Administration)

---

## 2. Key Responsibilities & Architecture (Reference)

- **Modular Enterprise Frontend:** Built and maintained a multi-tenant SaaS ERP frontend spanning 20+ functional modules, including electronic invoicing, purchasing, batch payment orders, treasury/bank reconciliation, accounting batches, fiscal year closing, and financial reporting.
- **Security & Auth Flow:** Implemented and hardened SvelteKit server hooks (`handle`, `handleFetch`) and `/api/*` proxies to inject and rotate JWT Bearer tokens server-side, return proper `401` JSON responses for expired API sessions, prevent XSS in dynamic modals, and enforce multi-company consistency across browser tabs.
- **Resilient UX & Form Handling:** Standardized SvelteKit `enhance` form actions and API proxies to properly handle session redirects, non-JSON/502 gateway errors, null-safe catalog loading, and timezone-safe date handling.
- **Fiscal & QR Integrations:** Maintained workflows for electronic tax-authority validation, QR-based fiscal document importing, and batch accounting generation.
- **Testing & CI Quality Gates:** Authored unit tests (Vitest) and E2E browser tests (Playwright) covering critical regressions, while enforcing `svelte-check`, ESLint/UI regression ceilings, production builds, and PR checks in GitHub Actions.

---

## 3. Portfolio Experience Description

### English
> I develop and maintain the frontend architecture of a multi-tenant SaaS ERP platform built with Svelte 5, SvelteKit 2, TypeScript, and Tailwind CSS 4. My work spans complex financial modules—including electronic invoicing, treasury, bank reconciliation, and accounting—while enforcing strict multi-company isolation, RBAC security, and automated quality gates with Vitest, Playwright, Docker, and GitHub Actions.

*(58 words)*

### Español
> Desarrollo y mantengo la arquitectura frontend de una plataforma ERP SaaS multiempresa construida con Svelte 5, SvelteKit 2, TypeScript y Tailwind CSS 4. Trabajo sobre módulos financieros complejos —facturación electrónica, tesorería, conciliación bancaria y contabilidad— garantizando aislamiento multiempresa, seguridad por roles (RBAC) y calidad continua con Vitest, Playwright, Docker y GitHub Actions.

*(54 words)*

---

## 4. CV Bullet Points

### English
- **Architected and maintained** modular enterprise workflows in **Svelte 5 (Runes), SvelteKit 2, TypeScript, and Tailwind CSS 4 / DaisyUI 5** across 20+ financial modules including invoicing, purchasing, treasury, bank reconciliation, and accounting.
- **Hardened server-side BFF proxies and SvelteKit hooks** to enforce multi-tenant company isolation, automatic JWT token rotation, XSS sanitization, and resilient error/session-expiry handling across API routes and form actions.
- **Implemented granular Role-Based Access Control (RBAC)** and **QR-based fiscal document import** workflows (`html5-qrcode`) alongside electronic tax-authority verification UIs.
- **Automated testing and CI/CD quality gates** using **Vitest, Playwright, ESLint, Prettier, svelte-check, Docker, and GitHub Actions**, introducing regression-ceiling checks to systematically eliminate legacy UI and lint debt.

### Español
- **Diseñé y mantuve** flujos modulares empresariales en **Svelte 5 (Runes), SvelteKit 2, TypeScript y Tailwind CSS 4 / DaisyUI 5** para más de 20 módulos financieros, incluyendo facturación electrónica, compras, tesorería, conciliación bancaria y contabilidad.
- **Fortalecí proxies BFF y server hooks en SvelteKit** para garantizar aislamiento multiempresa, rotación automática de tokens JWT, sanitización contra XSS y manejo resiliente de errores y expiración de sesión en rutas `/api/*` y form actions.
- **Implementé control de acceso granular por roles (RBAC)** y flujos de **importación de comprobantes fiscales por QR** (`html5-qrcode`) integrados con validaciones ante organismos fiscales.
- **Automatizé pruebas y quality gates en CI/CD** con **Vitest, Playwright, ESLint, Prettier, svelte-check, Docker y GitHub Actions**, incorporando techos de regresión para reducir de forma sostenida deuda técnica de UI y linting.
