# Portfolio Summary — PaseoRapido

## 1. Title
**PaseoRapido**

---

## 2. Type
- **EN:** Frontend App (PWA)
- **ES:** Aplicación Frontend (PWA)

---

## 3. Featured
**Secondary Card (Tarjeta secundaria)**  
Es una PWA mobile-first bien resuelta a nivel de UX/UI y lógica de negocio en el cliente (Svelte 5 Runes, Service Worker offline-first, wizard de dos fases), pero al no contar con backend, base de datos remota, autenticación ni suite de tests, encaja mejor como proyecto secundario frente a aplicaciones full-stack más complejas.

---

## 4. Summary

### English (~41 words)
Mobile-first offline PWA built with Svelte 5 for dog walkers to manage daily routes and payments one-handed. Features a two-phase pickup/dropoff wizard, dynamic pricing and debt tracking, monthly advance plans, and automatic `localStorage` state persistence with versioned backup recovery.

### Español (~43 words)
PWA mobile-first y offline diseñada con Svelte 5 para que paseadores de perros gestionen recorridos y cobros con una sola mano. Incluye un asistente en dos fases (recoger/dejar), control de deudas y tarifas, abonos mensuales y persistencia en `localStorage` con recuperación de respaldos.

---

## 5. Tech Stack
- **Framework:** Svelte 5 (`^5.56.3`, Runes API: `$state`, `$derived`, `$effect`)
- **Build Tool:** Vite (`^8.1.0`) + `@sveltejs/vite-plugin-svelte` (`^7.1.2`)
- **Styling & UI:** Tailwind CSS v4 (`^4.3.1`, `@tailwindcss/vite`), DaisyUI (`^5.5.23`), SweetAlert2 (`^11.26.25`)
- **PWA & Browser APIs:** Web App Manifest (`manifest.json`), Service Worker (`sw.js`, Cache Storage API), `localStorage` (persistencia y migración de versiones), Vibration API
- **Package Manager:** pnpm (`pnpm-lock.yaml`)
- **Testing / Deploy:** No configurados en el repositorio (sin scripts de test ni archivos de deploy).

---

## 6. Links
- **GitHub:** https://github.com/RibLucas23/PaseoPerros
- **Production / Live URL:** Falta (no figura en `README.md` ni en la configuración del proyecto).

---

## 7. Screenshot Suggestion
Capturar en vista móvil (o DevTools emulando ~390px de ancho) **la pantalla del modo "Paseo Activo" (Wizard de Recoger o Dejar Perros)** junto con una captura secundaria del **Dashboard principal (pestaña "Paseos")** con tarjetas de perros, saldo pendiente y el resumen superior de paseos/deuda/cobrado. El wizard en pantalla completa muestra inmediatamente el propósito diferencial de la app (uso con una mano, botones grandes, badges de duración/horario de retorno y estética dark mobile-first).

---

## 8. Experience Bullet

### English
I designed and built **PaseoRapido**, an offline-first Progressive Web App using Svelte 5, Tailwind CSS v4, and DaisyUI to streamline daily route and payment tracking for dog walkers. I implemented a resilient two-phase walk wizard with automatic `localStorage` state persistence, versioned data migration, and custom bottom-sheet modals optimized for one-handed mobile use.

### Español
Diseñé y desarrollé **PaseoRapido**, una Progressive Web App offline-first con Svelte 5, Tailwind CSS v4 y DaisyUI para agilizar el control diario de recorridos y cobros de paseadores de perros. Implementé un asistente de paseo en dos fases con persistencia automática en `localStorage`, migración de datos versionada y modales tipo *bottom sheet* optimizados para uso móvil con una sola mano.

---

## 9. CV Summary

### English
- **Engineered** an offline-first mobile PWA (`PaseoRapido`) using Svelte 5 Runes, Tailwind CSS v4, DaisyUI, and a custom Service Worker (Network-First/Cache-First strategies) for reliable field usage without connectivity.
- **Built** a stateful two-phase walk wizard (pickup/dropoff) with queue reordering, postponed-dog recovery, dynamic rate calculation, and automatic `localStorage` persistence with legacy schema migration.
- **Designed** a one-handed dark-mode UI featuring custom bottom sheets, SweetAlert2 confirmation flows, haptic feedback, and real-time monthly revenue and debt tracking.

### Español
- **Desarrollé** una PWA mobile-first y offline (`PaseoRapido`) con Svelte 5 Runes, Tailwind CSS v4, DaisyUI y un Service Worker propio (estrategias Network-First/Cache-First) para operar sin conexión en la vía pública.
- **Implementé** un asistente de recorrido en dos fases (recoger/dejar) con reordenamiento de puestos, recuperación de perros pospuestos, tarifas dinámicas y persistencia en `localStorage` con migración automática de versiones.
- **Diseñé** una interfaz en modo oscuro optimizada para una sola mano mediante *bottom sheets*, flujos de confirmación con SweetAlert2, respuesta háptica y seguimiento en tiempo real de deudas e ingresos mensuales.
