# Portfolio Summary — Cuentas Claras

## 1. Title
**Cuentas Claras**

---

## 2. Type
- **EN:** Full-Stack App (Mobile-First PWA)
- **ES:** Aplicación Full-Stack (PWA Mobile-First)

---

## 3. Featured
**Sí — Featured Project (Proyecto Destacado).**

**Por qué destacarlo:** Combina arquitectura full-stack real (SvelteKit 3 + Svelte 5 + Supabase PostgreSQL con RLS y funciones RPC `SECURITY DEFINER`), un motor de cálculo financiero en centavos testeado con Vitest (5 modos de división, múltiples pagadores, multi-moneda y simplificación de deudas), soporte offline/local + sincronización en la nube con autenticación híbrida (Google OAuth + links de invitado sin registro con PIN opcional) y experiencia PWA instalable en Vercel.

---

## 4. Summary

### English (42 words)
Mobile-first full-stack PWA for tracking personal debts, fixed expenses, installments, and group trips. Features integer-cent financial calculations across five split modes, debt-simplification transfers, hybrid Google OAuth plus zero-signup guest links, and cloud sync via Supabase PostgreSQL with Row Level Security.

### Español (43 words)
PWA full-stack mobile-first para gestionar deudas personales, gastos fijos, cuotas y viajes grupales. Incluye cálculos financieros en centavos con cinco modos de división, simplificación de transferencias, acceso híbrido con Google OAuth o links sin registro, y sincronización en Supabase PostgreSQL con RLS.

---

## 5. Tech Stack
- **Frontend & Framework:** Svelte 5 (Runes), SvelteKit 3, TypeScript, Vite
- **UI & Styling:** Tailwind CSS v4, daisyUI v5, Lucide Icons (`@lucide/svelte`), PWA (Web App Manifest + Service Worker)
- **Backend, Auth & Database:** Supabase (PostgreSQL, Row Level Security, triggers, `SECURITY DEFINER` RPCs, Google OAuth, `@supabase/ssr`, `@supabase/supabase-js`)
- **Testing & Quality:** Vitest, `svelte-check`, ESLint, Prettier, pnpm
- **Deploy & Observability:** Vercel (`@sveltejs/adapter-vercel`), Vercel Web Analytics (`@vercel/analytics`)

---

## 6. Links
- **GitHub:** https://github.com/RibLucas23/CuentasClaras
- **Producción (Vercel):** *Pendiente de agregar tu URL real de Vercel en el portfolio (no figura ninguna URL productiva hardcodeada en el repositorio).*

---

## 7. Screenshot Suggestion
Como es una **PWA Mobile-First** (`max-w-md`), conviene capturarla en **vista móvil** (o con marco de celular), idealmente en estas dos pantallas:
1. **Vista principal (`/` — Inicio):** con la tarjeta verde de balance unificado visible y al menos una persona expandida mostrando el cruce entre deuda 1 a 1 + grupo y el botón **Saldar**.
2. **Detalle de Grupo (`/grupos/[id]`):** pestaña **Saldos**, donde se ven las transferencias mínimas simplificadas, el desglose por categorías y los botones para compartir por WhatsApp.

---

## 8. Experience Bullet

### English
I designed and built **Cuentas Claras**, a mobile-first full-stack PWA for managing personal debts, recurring bills, installments, and shared group expenses. I engineered a pure TypeScript cent-based financial engine with five split modes and greedy debt simplification verified by Vitest, paired with a dual Local/Supabase persistence layer featuring Google OAuth, automatic phone-number record linking, and zero-signup guest access via `SECURITY DEFINER` RPCs.

### Español
Diseñé y desarrollé **Cuentas Claras**, una PWA full-stack mobile-first para gestionar deudas personales, gastos fijos, cuotas y gastos grupales. Implementé un motor financiero puro en TypeScript basado en centavos con cinco modos de división y simplificación de transferencias validado con Vitest, junto con una capa dual Local/Supabase con Google OAuth, vinculación automática por teléfono y acceso de invitados sin registro mediante RPCs `SECURITY DEFINER`.

---

## 9. CV Summary

### English
- **Architected** a mobile-first full-stack PWA using **SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS, daisyUI, and Supabase (PostgreSQL + RLS)**, deployed on **Vercel** with offline-ready Service Worker updates and **Vercel Web Analytics**.
- **Engineered** an integer-cent financial calculation engine supporting 5 expense-splitting modes, multi-payer expenses, multi-currency balances, and minimum-transfer debt simplification, backed by **Vitest** unit tests and strict type checking.
- **Implemented** a hybrid authentication and sync model combining 1-click **Google OAuth**, automatic phone-based debt/group claiming via PostgreSQL triggers, and zero-signup shareable group links protected by optional PIN-hashed **RPCs**.

### Español
- **Arquitecturé** una PWA full-stack mobile-first con **SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS, daisyUI y Supabase (PostgreSQL + RLS)**, desplegada en **Vercel** con Service Worker actualizable y **Vercel Web Analytics**.
- **Desarrollé** un motor financiero en centavos enteros con 5 modos de división de gastos, múltiples pagadores, saldos multi-moneda y simplificación mínima de transferencias, respaldado por tests unitarios en **Vitest** y tipado estricto.
- **Implementé** un sistema híbrido de autenticación y sincronización que combina **Google OAuth** en 1 clic, vinculación automática de deudas/grupos por número de celular mediante triggers en Postgres y links compartidos sin registro protegidos por **RPCs** con PIN opcional.
