# Handover & Peer Usability Fixes — Antikvariaatti Vanha Sivu

## 1. Summary of Peer Usability Findings & Fixes Implemented

Based on the peer usability test report on our E4 site, we addressed all four reported findings alongside the final E5/E6 polish:

1. **Practical details split across locations (Severity 2):**
   * **Finding:** On `contact.html`, the shop address was listed without opening hours, requiring visitors to open the `Shop Hours` popover separately.
   * **What was fixed:** Added the full opening hours (`Tue–Fri 11:00–17:00, Sat 10:00–14:00 (Sun–Mon closed)`) directly below the address in the *Find Our Bookshop* section on `contact.html`, while keeping the `Shop Hours` popover accessible from every page.

2. **Demo limitation unclear before submitting a book wish (Severity 2):**
   * **Finding:** The introduction above the form on `contact.html` did not mention that the form is a browser-only demo until after submission.
   * **What was fixed:** Added an explicit note directly above `#wish-form` on `contact.html` stating that the form prepares a demo book wish locally in the browser without sending an email.

3. **Limited sorting options for a large catalogue (Severity 1):**
   * **Finding:** The catalogue sort selector only offered *Default order* and *Price: cheapest first* across 240 books.
   * **What was fixed:** Expanded `#sort-select` on `listing.html` (matching the React catalogue at `listing/`) with **Price: highest first**, **Title: A–Z**, **Title: Z–A**, **Year: newest first**, and **Year: oldest first**.

4. **Mobile navigation used several rows (Severity 1):**
   * **Finding:** On narrow mobile screens, navigation links and the `Shop Hours` button wrapped across three rows, taking extra vertical space.
   * **What was fixed:** Added compact mobile spacing and padding rules for `header nav ul` and `.nav-popover-btn` on screens `<= 600 px` in `style.css` while preserving clear touch targets and visible keyboard focus outlines.

## 2. Additional Technical Polish for Final Return

* **Direct item route (`HashRouter` `#/item/:id`):** Added `getBookById()` in `app/src/api.ts` so opening a direct book URL (e.g., `#/item/b110`) fetches that single book immediately instead of paginating sequentially through all 240 books.
* **Consistent UTF-8 header & footer across all pages:** Fixed character encoding (`Ähtäri`) across `about.html`, `listing.html`, and `contact.html` so `<header>`, `<nav>`, and `<footer>` match identically across all root HTML files.

## 3. Known Limitations

* **Client-side demo form:** Because this is a static GitHub Pages frontend without a custom backend mailer, `contact.html` validates inputs and saves a local demo summary in `localStorage` rather than dispatching real emails.
* **Public course catalogue API:** Book data and condition codes depend on the external course API (`customer=10`), with automatic `Retry-After` backoff and error recovery built into both the Vanilla JS and React + TanStack Query catalogues.
