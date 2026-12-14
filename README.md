# #130 Online Shop (Intermediate)

A demo storefront: searchable catalogue, cart with quantities and shipping
rules, validated checkout, and a persistent order history.

## Features
- 16 sample products in 6 categories, CSS/SVG product artwork (no images)
- Search, category filter, sort by popularity/price/name, empty state
- Cart: add, increment/decrement, remove; free shipping over ₹999 else ₹79
- Checkout validation (name, email, address, payment, non-empty cart)
- Orders persisted in localStorage; cart persists across reloads

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo and product art,
`localStorage` only.

## Honest limits
- **Demo shop:** products/prices are sample data, labelled in the UI.
  Checkout only writes a local order record — no payment gateway, no real
  payment, no shipping, no account system.

Built by MITHAIGHAR TOUFIQ
