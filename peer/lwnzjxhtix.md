# Peer Usability Test — lwnzjxhtix

## 1. First Look (Before Exploring)
* **First impression (5 seconds):** Atmospheric lakeside sauna booking site (*Kuivasjärven Rantasaunat*) with a full-screen lake photograph, dark translucent cards (*About Us*, *Our Mission*), and three clearly priced sauna cards (*Smoke Sauna*, *Wood-Fired Lakeside Sauna*, *Cabin Sauna*).
* **What the site appears to be and offer:** Evening lakeside sauna rentals in Seinäjoki with capacity details, weekday/weekend pricing, and an evening availability checker.
* **Initial clarity of navigation and layout:** The four links (`Homepage`, `Listings`, `About`, `Contact`) split left and right around a central sauna logo, though the right edge clips `Contact` on narrower desktop widths.

## 2. Tasks 2–5

| Task | Result (Pass / Partial / Fail) | Time | What Happened |
| :--- | :--- | :--- | :--- |
| **Task 2:** Find an item using search or filter | Fail | 25 s | `listing.html` displays `"Showing 3 of 3 saunas"` with interactive evening checkboxes (`✓ Free` / `✗ Booked`), but there is no search box or category/availability filter. |
| **Task 3:** Sort or browse to see price and condition | Partial | 20 s | Capacities (`up to 4/8/12 people`) and per-evening prices (`70 €`–`252 €`) are easy to compare across the three cards, though there is no price or capacity sort control. |
| **Task 4:** Open a single item view and return back | Fail | 15 s | Clicking a sauna title or image does nothing; there is no dedicated single-sauna detail page. |
| **Task 5:** Use the contact/wish form and keyboard navigation | Partial | 35 s | `contact.html` has clear `*` required field labels (`Your name *`, `Your email *`, `Your message to us *`) and a `Before you book` popover button, but the main navigation menu disappears completely on `contact.html`. |

## 3. Findings (Ordered Most Severe First)

1. **[High] Missing main navigation menu on `Contact` page:**
   * **Evidence:** On `contact.html`, the top header bar contains only a teal `Before you book` button and omits all links (`Homepage`, `Listings`, `About`, `Contact`) shown on the other pages.
   * **Impact on user:** Users visiting `contact.html` cannot navigate back to `Homepage` or `Listings` without using the browser Back button.
2. **[Medium] No search, filter, sort, or single-item detail view on `Listings`:**
   * **Evidence:** `listing.html` renders three static columns (*Smoke sauna*, *Lakeside sauna*, *Cabin sauna*) with checkboxes for free evenings, with no search bar, sort selector, or clickable item detail route.
   * **Impact on user:** Users cannot filter for free dates across saunas, sort by price/capacity, or open a dedicated detail view for one sauna.
3. **[Medium] Header right link clips on narrower viewports and `Home` lacks a top `<h1>`:**
   * **Evidence:** At medium desktop width on `index.html`, the rightmost navigation item `Contact` is clipped to `"Co"`, and the page starts directly with `<h2>` headings (*About Us*, *Our Mission*, *Our Saunas*) without an `<h1>`.
   * **Impact on user:** Keyboard and desktop users lose access to the `Contact` link at narrower widths, and screen-reader heading hierarchy is inconsistent.

## 4. What Went Well
* Clear, scannable pricing and capacity comparison on both the home cards (`Weekday` vs `Weekend` rates) and the `Listings` evening availability checklist (`✓ Free` vs `✗ Booked`).
* Friendly, readable `Contact Us!` page with clear required field markers (`*`) and helpful guidance (`"We confirm every booking by phone."`).
