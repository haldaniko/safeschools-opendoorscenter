# PayPal Hosted Button integration

The donation section renders PayPal Hosted Button `DDBAX4ASJ84UW` through the official PayPal JavaScript SDK. The SDK is loaded once in `index.html`; `PayPalHostedButton` in `src/App.jsx` renders the checkout.

The three donation cards are giving guides. They scroll visitors to the PayPal form, where the visitor must confirm the final amount. Payment configuration, receipts and transaction handling belong to the Hosted Button in the PayPal Business account.

This integration intentionally has no client secret and no server-side capture endpoint: PayPal owns the hosted checkout. The client ID and hosted button ID are public identifiers supplied by PayPal.

The Fastify Content Security Policy allows PayPal scripts, frames, images, styles and network requests. Cross-origin popups are also permitted for checkout.

Before changing donation amounts, recurring options or settlement currency, edit the saved button in PayPal and paste the replacement client ID or hosted button ID into the site if PayPal generates new values. Test a small real donation after deployment and verify it appears in the intended PayPal account before announcing the page.
