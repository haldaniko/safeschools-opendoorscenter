# PayPal hosted donation link

The donation cards link directly to PayPal's hosted payment page for `DDBAX4ASJ84UW`:

`https://www.paypal.com/ncp/payment/DDBAX4ASJ84UW`

The three amounts on the website are giving guides. Each button opens PayPal in a new tab, where the visitor must confirm the final amount and choose one-time or monthly giving. The website does not transmit the selected amount or monthly checkbox state because this hosted link has no documented URL parameters for those values.

This integration intentionally has no JavaScript SDK, client secret or server-side capture endpoint. PayPal owns the hosted checkout, receipts and transaction handling. Because checkout is a normal external link rather than an embedded widget, the site's Content Security Policy does not need to allow PayPal scripts or frames.

Before changing donation amounts, recurring options or settlement currency, edit the saved button in PayPal and paste the replacement client ID or hosted button ID into the site if PayPal generates new values. Test a small real donation after deployment and verify it appears in the intended PayPal account before announcing the page.
