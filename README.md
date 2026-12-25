# Keystack

Open `preview.html` for the self-contained store, or run `npm ci` and `npm run dev` with Node 22.18+. Use the category buttons to switch between keyboard, mouse, monitor, charger and external storage. Each category remembers its last selection during the session. Choose a finish to change the product and background together.

Run `npm test` for pricing, SKU, URL, compatibility and mixed cart tests. Run `npm run build` for the type-checked production site in dist/ and `npm run offline` to regenerate preview.html.

Deploy dist/ to a static host to share links across devices. The web app uses query parameters and the offline preview uses a fragment on the local file path. Cart storage depends on browser settings. Prices and shipping estimates are sample data.

Use the palette menu in the header to switch between Black and White. White is the default and replaces the older Blue and Blank preferences. Continue shopping keeps the cart intact. Checkout opens a demo review. Confirming the demo order clears the cart locally without sending any data or processing a payment.

Run `node scripts/report.mjs` to refresh test-cases.csv. Additional simulated interaction results are recorded in checkout-checks.csv.
