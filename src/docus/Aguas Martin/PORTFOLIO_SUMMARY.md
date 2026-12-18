# Portfolio Summary — Aguas Martin

## 1. Title
**Aguas Martin** *(Delivery, Debt & Returnable Container Manager)*

---

## 2. Type
- **English:** Offline-First PWA / Frontend Web App
- **Español:** Aplicación Web Progresiva (PWA) Offline-First / Frontend

---

## 3. Featured
**Featured Project (Destacado).**  
Resuelve un problema de negocio real con una arquitectura offline-first completa: transacciones atómicas en IndexedDB, modelo de cuenta corriente unificada por domicilio con múltiples contactos, control de envases retornables, capa de repositorios desacoplada para futura sincronización en la nube, ciclo de instalación/actualización PWA en Vercel y tests unitarios automatizados.

---

## 4. Summary

### English (~41 words)
Offline-first mobile PWA for water and soda delivery businesses that unifies money debts and returnable container balances per household rather than individual contacts. Built with Svelte 5, IndexedDB (Dexie), and a repository layer ready for future cloud sync.

### Español (~43 words)
PWA móvil offline-first para repartos de agua y soda que unifica deudas y envases retornables por domicilio en lugar de contactos individuales. Desarrollada con Svelte 5, IndexedDB (Dexie) y una capa de repositorios desacoplada lista para escalar a la nube.

---

## 5. Tech Stack
- **Frontend & UI:** Svelte 5 (Runes), TypeScript, Tailwind CSS v4, daisyUI v5, Lucide Svelte
- **Offline Persistence & PWA:** Dexie.js (IndexedDB), `vite-plugin-pwa`, Workbox (`workbox-window`)
- **Build & Tooling:** Vite 6, `svelte-check`, pnpm
- **Testing:** Vitest, `fake-indexeddb`
- **Deploy / Hosting:** Vercel (`vercel.json` configurado con headers `Cache-Control` para `sw.js` y `manifest.webmanifest`)

---

## 6. Links
- **GitHub:** https://github.com/RibLucas23/AppAguas
- **Production URL:** *Falta agregar* (no figura en `README.md` ni en archivos de configuración; sumar la URL de Vercel cuando corresponda).

---

## 7. Screenshot Suggestion
Capturar la vista móvil (`390×844`) de **Detalle de Casa (`HouseDetailView`)** mostrando la tarjeta de saldo en dinero + envases pendientes, los 3 botones de acción rápida (`+ Pedido`, `Pago`, `Envases`), los múltiples contactos vinculados a la misma casa y el historial unificado con trazabilidad de quién pidió y quién pagó. Como segunda imagen opcional, capturar **Casas (`HousesView`)** con los filtros rápidos y badges de deuda/envases.

---

## 8. Experience Bullet

### English
I designed and built **Aguas Martin**, an offline-first mobile PWA to manage water and soda deliveries, customer debts, and returnable containers without requiring an internet connection. I architected a household-centric ledger with atomic IndexedDB transactions via Dexie.js and decoupled repository interfaces, enabling multi-contact traceability (one person orders, another pays) while keeping the app ready for future cloud synchronization.

### Español
Diseñé y desarrollé **Aguas Martin**, una PWA móvil offline-first para gestionar repartos de agua y soda, cuentas corrientes y envases retornables sin depender de conexión a internet. Implementé un modelo de cuenta unificada por domicilio con transacciones atómicas en IndexedDB (Dexie.js) y una capa de repositorios desacoplada, logrando trazabilidad por contacto (una persona pide, otra paga) y dejando la arquitectura lista para sincronización en la nube.

---

## 9. CV Summary

### English
- **Architected** an offline-first mobile PWA using **Svelte 5, TypeScript, Tailwind CSS, and daisyUI**, implementing a household-level ledger that unifies debts and returnable container balances across multiple contacts.
- **Engineered** atomic local persistence with **Dexie.js (IndexedDB)** behind abstracted repository interfaces (`IHouseRepository`, `IMovementRepository`, `ICatalogRepository`) plus JSON backup/restore, validated with **Vitest** and `fake-indexeddb`.
- **Configured** installable PWA capabilities and prompt-based Service Worker updates via **vite-plugin-pwa** and **Workbox**, deployed on **Vercel** with custom cache-control headers.

### Español
- **Diseñé** una PWA móvil offline-first con **Svelte 5, TypeScript, Tailwind CSS y daisyUI**, modelando cuentas corrientes por domicilio que unifican deudas y envases retornables entre múltiples contactos.
- **Implementé** persistencia atómica local con **Dexie.js (IndexedDB)** detrás de interfaces de repositorio desacopladas (`IHouseRepository`, `IMovementRepository`, `ICatalogRepository`) y respaldo JSON, validado con **Vitest** y `fake-indexeddb`.
- **Configuré** instalación nativa en dispositivos móviles y avisos de actualización vía Service Worker con **vite-plugin-pwa** y **Workbox**, optimizado para despliegue en **Vercel**.
