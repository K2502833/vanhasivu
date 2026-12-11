# Peer Usability Test — tgkaebzlvt

## 1. First Look (Before Exploring)
* **First impression (5 seconds):** Warm, welcoming bakery-café website (*Leipomo-kahvila Voisilmä*) with a dark green header, custom logo, cream background, and clear serif headings.
* **What the site appears to be and offer:** A bakery-café in Seinäjoki offering fresh pastries, cakes, coffee, allergen information, opening hours, and custom cake orders.
* **Initial clarity of navigation and layout:** Top navigation (`Home`, `About Us`, `Our Menu`, `Contact`, `Quick Links`) is clean, well spaced, and highlights the active page clearly.

## 2. Tasks 2–5

| Task | Result (Pass / Partial / Fail) | Time | What Happened |
| :--- | :--- | :--- | :--- |
| **Task 2:** Find an item using search or filter | Partial | 25 s | Category buttons (`All`, `Sweet Treats`, `Fresh Bakes`, `Coffee and Drinks`, `Vegan`) filter the menu cards and update `"Showing 12 of 12 loaded menu items (12 total)."`, but there is no text search input. |
| **Task 3:** Sort or browse to see price and condition | Partial | 20 s | Prices (`2,00 €`–`7,20 €`) and allergen lists are easy to scan on each card, though there is no price or name sort selector. |
| **Task 4:** Open a single item view and return back | Fail | 15 s | Menu cards are display-only containers with no links to open a dedicated single-item detail page. |
| **Task 5:** Use the contact/wish form and keyboard navigation | Pass | 40 s | `Quick Links` opens a clean dropdown menu; `contact.html` includes a structured *Order a Cake* form with native validation and clear keyboard `Tab` order. |

## 3. Findings (Ordered Most Severe First)

1. **[High] Contradictory allergen and dietary tags on menu items:**
   * **Evidence:** On `listing.html`, *Cinnamon bun – 3,20 €* displays `"Allergens: gluten, lactose, eggs"` directly above `"Vegan"`.
   * **Impact on user:** Customers with dairy or egg allergies or vegan dietary needs receive conflicting information about whether the item is safe to eat.
2. **[Medium] No text search, sort control, or single-item detail page on `Our Menu`:**
   * **Evidence:** `listing.html` provides five category buttons (`All`, `Sweet Treats`, `Fresh Bakes`, `Coffee and Drinks`, `Vegan`) but no search input, no sort dropdown, and no clickable item links.
   * **Impact on user:** Users cannot search for a specific pastry by name, sort items by price, or open a dedicated detail view.
3. **[Low] Required fields in `Order a Cake` form lack visual indicators before submission:**
   * **Evidence:** On `contact.html`, labels such as `Phone Number:`, `Choose a Cake:`, `Cake Size:`, and `Preferred Pickup Date:` do not indicate which inputs are required until the user clicks `Send Cake Request`.
   * **Impact on user:** Users may skip mandatory fields on their first attempt to submit a cake order.

## 4. What Went Well
* Consistent, polished visual design across all four pages (`Home`, `About Us`, `Our Menu`, `Contact`) with an accessible `Quick Links` menu and clear opening hours table.
* Dedicated `Allergen Information` section on `about.html` paired with clear per-item allergen lists and prices on `listing.html`.
