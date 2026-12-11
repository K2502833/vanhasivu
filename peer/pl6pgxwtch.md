# Peer Usability Test — pl6pgxwtch

## 1. First Look (Before Exploring)
* **First impression (5 seconds):** Clean, bold festival landing page (*Pohjanpiha Festival*) with a high-contrast dark navy header, orange accents, and three clear summary cards ("2 days", "3 stages", "~30 artists").
* **What the site appears to be and offer:** A two-day summer music festival on a farmyard by the lake in Alavus, offering lineup browsing, area/accessibility information, contact questions, and ticket purchases.
* **Initial clarity of navigation and layout:** Top navigation (`Home`, `Lineup`, `Area`, `Contact`, plus a `Tickets` button) is immediately visible and easy to scan.

## 2. Tasks 2–5

| Task | Result (Pass / Partial / Fail) | Time | What Happened |
| :--- | :--- | :--- | :--- |
| **Task 2:** Find an item using search or filter | Partial | 35 s | Category buttons (`Bread`, `Cake`, `Pastry`, `Savoury`) filter the table rows, but the list shows bakery items instead of festival lineup artists and the `"Showing 12 of 12."` counter never updates. |
| **Task 3:** Sort or browse to see price and condition | Partial | 30 s | Prices (`2,00 €`–`8,70 €`) and allergen/dietary info are clearly shown in a table, but there is no sort control or pagination. |
| **Task 4:** Open a single item view and return back | Fail | 20 s | Rows in the Lineup table are plain text with no link to a single-item detail view; clicking `Buy tickets` or `Tickets` redirects externally to `https://example.com`. |
| **Task 5:** Use the contact/wish form and keyboard navigation | Pass | 40 s | Keyboard `Tab` navigation reaches all inputs and buttons; submitting `Contact` empty triggers `"Please fill out this field."` validation, and `Quick answers` opens a popover menu. |

## 3. Findings (Ordered Most Severe First)

1. **[High] External dead link on `Tickets` and `Buy tickets` buttons:**
   * **Evidence:** Clicking either `Buy tickets` on `index.html` or `Tickets` in the header navigates away from the site to `https://example.com` ("This domain is for use in documentation examples").
   * **Impact on user:** Visitors trying to check ticket prices or buy tickets hit an external placeholder page with no way back except the browser Back button.
2. **[High] Domain mismatch between festival pages and API data:**
   * **Evidence:** `Lineup` (`listing.html`) lists bakery products (*Almond cookie*, *Blueberry pie*, *Rye roll*) under *Bread / Cake / Pastry / Savoury* with `"Search products"`, and `Area` (`about.html`) displays *"Leipomo-kahvila Voisilmä, Kauppakatu 12, 60100 Seinäjoki"* under *Festival details* while the paragraph above describes a farmyard in Alavus.
   * **Impact on user:** Users looking for festival bands, stage schedules, or venue address get conflicting bakery data.
3. **[Medium] Filtered item count stays stuck at `"Showing 12 of 12."` and no item detail view exists:**
   * **Evidence:** Selecting `Bread` displays 1 row (*Rye roll*) and selecting `Savoury` displays 3 rows, yet the status line above the table still reads `"Showing 12 of 12."`; clicking an item does not open a detail view.
   * **Impact on user:** Users cannot tell how many items matched a filter or view full item details.
4. **[Low] `Quick answers` popover overlaps introductory text on `Contact`:**
   * **Evidence:** On `contact.html`, clicking `Quick answers` opens a white box directly over the instructional sentence (`"...ed to our email yet. It checks your question..."`).
   * **Impact on user:** Instructions become partially unreadable while the popover is open.

## 4. What Went Well
* Strong visual hierarchy, colour contrast, and clean typography across all pages, with clear accessibility highlights (`Step-free route to all three stages`, `Accessible parking`).
* Clear form labels, helper hints (`"Like name@example.com"`, `"At least 10 characters"`), and working empty-field validation on `contact.html`.
