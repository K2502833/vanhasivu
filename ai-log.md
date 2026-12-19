# AI Exercise Log – Antikvariaatti Vanha Sivu

**Project:** Antikvariaatti Vanha Sivu  
**Student:** Puja Manandhar  
**Course:** Web Development (E1–E4)

## E1 – Understanding the Client Brief & Website Proposal

* **Tool used:** ChatGPT
* **Purpose:** To understand the client's requirements, plan the four-page website structure, and organise the client proposal in `plan.md`.
* **How AI helped:** Helped identify key client requirements (searchable book catalogue, book details, gradual loading, customer wish form) and structure `plan.md` into goals, visitors, page content, inspiration, tone, and next steps.
* **My work:** I reviewed the client brief, chose the four pages (Home, About, Catalogue, and Contact), wrote `plan.md`, and built the semantic HTML foundation across all pages.

## E2 – CSS Styling, Colour Contrast & Responsive Layout

* **Tools used:** ChatGPT and GitHub Copilot
* **How I used AI for assistance:** Checked CSS custom properties for light/dark mode (`prefers-color-scheme`), mobile-first Flexbox/Grid layout patterns, and `4.5:1` WCAG contrast guidelines.
* **My work:** I authored `style.css`, tested responsive behaviour down to `320 px` without horizontal overflow, and verified keyboard focus indicators and colour contrast.

## E3 – JavaScript Interactivity, Forms, Storage, and Popover

* **Tools used:** Google Gemini, ChatGPT, and GitHub Copilot
* **How I used AI for assistance:**
  * Checked my ideas for structuring `app.js` with `defer` so my book search and condition filter update a `role="status"` counter cleanly.
  * Asked for examples and debugging tips on custom form validation (`form.noValidate = true`), linking error messages with `aria-describedby`, setting `aria-invalid="true"`, and moving focus to the first invalid field.
  * Reviewed best practices for saving and restoring catalogue filter choices and form drafts with `localStorage`, as well as using the native HTML `popover` attribute.
  * Used Copilot suggestions for small syntax completions while writing and adjusting the code to fit my existing HTML and CSS.
* **What I implemented and verified myself:**
  * Integrated the markup, styles, and JavaScript across `index.html`, `about.html`, `listing.html`, `contact.html`, `style.css`, and `app.js`.
  * Tested every interaction using keyboard only (`Tab`, `Enter`, `Space`, and `Esc` to close the popover).
  * Verified `localStorage` persistence after page reload, validation focus handling, `320 px` responsive layout without horizontal scrolling, and `4.5 : 1` contrast in both light and dark modes.

## E4 – Course API Integration, Pagination, Sorting, Error Handling & Semantic Cleanup

* **Tools used:** Google Gemini, ChatGPT, and GitHub Copilot
* **How I used AI for assistance:**
  * Checked the structure of `fetch()` with `async`/`await`, `URL`, and `searchParams` to load book data for customer `10` (`Antikvariaatti Vanha Sivu`) and map numeric condition codes (`1`–`5`) to words from `/customer`.
  * Reviewed patterns for handling `429 Too Many Requests` with `Retry-After` backoff, `500` server errors (`res.ok`), empty search states, and missing/`null` book fields safely via `<template>` and `textContent`.
  * Verified how to implement cursor-based pagination (`next` / `&cursor=`) and server-side price sorting (`&sort=price`) requested in the client change request.
  * Reviewed teacher feedback from E3 regarding heading order (`<h2>` inside `#shop-info` appearing before `<h1>`) and placing the `Shop Hours` popover trigger button inside `<nav>`.
  * Used Copilot for small syntax completions while integrating the API code into my existing `app.js` and `style.css`.
* **What I implemented and verified myself:**
  * Updated `listing.html` with `<template>`, search and price-sort controls, an empty-state wish link, and a "Show more books" button, while keeping `<header>`, `<nav>`, and `<footer>` identical across all four HTML pages.
  * Moved the `Shop Hours` popover button outside `<nav>` inside `<header>` and moved `<div id="shop-info" popover>` below `<footer>` across all four pages so `<h1>` is strictly the first heading in document order.
  * Tested the live catalogue against simulated API states (`slow`, `empty`, `429`, and `500`) in browser DevTools and confirmed no `mode` or `simulate` parameters remain in the final code.
  * Verified keyboard navigation, `aria-busy` / `role="status"` announcements, `320 px` responsive layout, and `4.5 : 1` colour contrast in both light and dark modes.

## E5 – React & TypeScript Catalogue App, HashRouter & Vanilla vs. React Comparison

* **Tools used:** Google Gemini, ChatGPT, and GitHub Copilot
* **How I used AI for assistance:**
  * Checked how to structure a Vite + React + TypeScript application inside `app/` alongside the existing E1–E4 static HTML pages and configure a two-part GitHub Actions workflow (`deploy.yml`) to publish the built React app under `listing/`.
  * Reviewed TypeScript interfaces (`Book`, `ItemsResponse`, `CustomerInfo`, `LoadStatus`), `CustomerContext` (`10`), and `useEffect` data fetching with `AbortController` and `429` retry handling.
  * Verified `HashRouter` routing (`/`, `/item/:id`, and `*`) so browser reloads work cleanly on GitHub Pages without 404 errors, and checked controlled input state (`value` + `onChange`) across Loading, Error, Empty, and Data states.
  * Used Copilot for small TypeScript and JSX syntax completions while building the components and CSS.
* **What I implemented and verified myself:**
  * Created `app/` with strict TypeScript types (`types.ts`, `config.ts`, `CustomerContext.tsx`, `api.ts`), reusable components (`Header.tsx`, `Footer.tsx`, `BookCard.tsx`), and routed pages (`CataloguePage.tsx`, `BookDetailPage.tsx`, `NotFoundPage.tsx`).
  * Kept the semantic heading hierarchy (`<h1>` as the first heading in document order, `Shop Hours` popover trigger outside `<nav>`, and popover content after `<footer>`) and light/dark responsive styling (`320 px` and `4.5 : 1` contrast).
  * Tested live deployment at `https://github.io`, verified browser reload on `#/item/:id`, ran Lighthouse audits on both the Vanilla and React pages, and documented the real measurements in `react.md`.

## Live Task – Home Page Promo Campaign Banner

* **Tools used:** Google Gemini, ChatGPT, and GitHub Copilot
* **How I used AI for assistance:**
  * Checked the structure of `fetch()` with `URLSearchParams` to load the active promo campaign for customer `10` from `/promo` and render `title` (when present) and exact `text` via `textContent`.
  * Reviewed hiding the promo `code` behind a `<button>`, setting `data-revealed="true"` and removing the button on click, and storing reveal state per campaign `id` in `localStorage`.
  * Verified graceful fallback when the `/promo` endpoint fails so `#promo` remains hidden without affecting the rest of `index.html`.
* **What I implemented and verified myself:**
  * Added `<section id="promo" hidden></section>` to `index.html`, styled `#promo` and `.promo-code` in `style.css`, and implemented `initPromo()` in `app.js`.
  * Tested default campaign reveal, page reload persistence, `?simulate=new`, and `?simulate=500` locally in the browser while leaving `listing/` untouched.

## E6 – TanStack Query Server-State Migration, Retry-After Caching & Peer Testing

* **Tools used:** Google Gemini, ChatGPT, and GitHub Copilot
* **How I used AI for assistance:**
  * Checked how to replace manual `useEffect` fetch state with `@tanstack/react-query` (`useQuery`, `useInfiniteQuery`, `skipToken`, and `@tanstack/react-query-devtools`).
  * Reviewed custom `ApiError` handling (`status` and `retryAfter`) with `QueryClient` `retry` (retrying only `429` and `5xx` up to 3 times) and `retryDelay` respecting `Retry-After` headers.
  * Verified cache key sharing (`['customer', customer]`, `['books', customer, 'list', { q, sort }]`, and `['books', customer, 'all']`) with `staleTime: 60_000` so navigating from the catalogue to a book detail page and back serves from cache without duplicate network requests.
* **What I implemented and verified myself:**
  * Updated `api.ts`, `main.tsx`, `CataloguePage.tsx`, and `BookDetailPage.tsx` with strict TypeScript types (`tsc -b` passed with 0 errors).
  * Tested Loading (`failureCount` retry status), Error (`refetch()` button), Empty, and Data states, as well as cached back-navigation in DevTools Network and React Query Devtools.
  * Completed structured usability peer testing on assigned student sites and documented findings in `peer/`.

## Final Return (20.12.) – Peer Usability Fixes, Direct Item Route & Handover

* **Tools used:** Google Gemini, ChatGPT, and GitHub Copilot
* **How I used AI for assistance:**
  * Asked for help troubleshooting why direct `#/item/:id` URLs timed out during sequential pagination and why `about.html`, `listing.html`, and `contact.html` had a header/footer character encoding mismatch.
  * Used AI to review my ideas for organizing `handover.md` and structuring a single-item fetch fallback in TypeScript, while writing and testing the edits myself.
* **What I implemented and verified myself:**
  * Wrote and tested `getBookById()` in `app/src/api.ts` and updated `BookDetailPage.tsx` (`tsc -b && vite build` passed with 0 errors).
  * Updated `contact.html` (opening hours next to address and upfront demo notice), `listing.html` (expanded sort options), `about.html` (consistent UTF-8 `Ähtäri` header/footer), and `style.css` (compact mobile navigation).
  * Created `handover.md` documenting all peer-test fixes and remaining limitations, and verified the changes on desktop and mobile widths.
