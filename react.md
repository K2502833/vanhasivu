# Vanilla JS vs. React — Comparison for Antikvariaatti Vanha Sivu (E5)

## 1. Measured Bundle Size & Lighthouse Scores

| Metric | Vanilla HTML/CSS/JS (`index.html` / `listing.html`) | React + TypeScript + React Router (`listing/`) |
| :--- | :--- | :--- |
| **JavaScript size (uncompressed)** | `10.90 kB` (`app.js`, 0 framework runtime) | `268.66 kB` (`dist/assets/index-*.js`) |
| **JavaScript size (gzipped)** | ~`3.5 kB` | `85.02 kB` |
| **CSS size (uncompressed / gzip)** | `8.22 kB` (`style.css`) | `4.76 kB` (`1.43 kB` gzip) |
| **Lighthouse — Performance** | **100** | **99** |
| **Lighthouse — Accessibility** | **100** | **98** |
| **Lighthouse — Best Practices** | **96** | **100** |
| **Lighthouse — SEO** | **90** | **90** |

## 2. What Was Easier in React vs. Vanilla JS

* **Easier in React:**
  * **UI state synchronization:** Managing Loading, Error, Empty, and Data states (`status === 'loading' | 'error' | 'ready'`) with JSX conditional rendering was much cleaner and less error-prone than manually toggling `.hidden` attributes and calling `replaceChildren()` on DOM nodes in `app.js`.
  * **Multi-view navigation (`HashRouter`):** Adding a dedicated book detail route (`/item/:id`) and a 404 route (`*`) without full page reloads or extra `.html` files took a few lines of `<Routes>`, whereas in Vanilla JS each new view required separate DOM templates or separate HTML files.
  * **Type safety & shared context:** Passing `CUSTOMER_ID = 10` via `CustomerContext` and typing API responses (`Book`, `ItemsResponse`) caught field mismatches at compile time (`tsc -b`) instead of at runtime in the browser.

* **Easier in Vanilla JS:**
  * **Zero build pipeline & tiny payload:** Vanilla HTML/CSS/JS needed no `node_modules`, no Vite config, and no two-part GitHub Actions build step—just direct files with a ~25× smaller JS footprint.
  * **Native browser features without wrapper overhead:** Native `<template>` cloning, `popover`, and `form.noValidate` worked directly on the DOM without needing `AbortController` cleanup effects or controlled input plumbing.

## 3. Recommendation for Antikvariaatti Vanha Sivu

For **Antikvariaatti Vanha Sivu**, I would recommend keeping the **plain HTML/CSS pages (`index.html`, `about.html`, `contact.html`)** for the static informational pages and using the **React version for the interactive catalogue (`listing/`)** only if the shop plans to add more interactive views (such as book detail pages, reservation/wish carts, or multi-step filters). If the shop only needs a lightweight, fast-loading brochure site with basic search and sorting, the **Vanilla JS version** is simpler to maintain for a small local bookshop because it has no build toolchain and loads almost instantaneously even on slow mobile connections.
