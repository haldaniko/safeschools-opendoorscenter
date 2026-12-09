# Future PayPal integration

No payment code is enabled yet. The donation cards currently collect only the chosen amount and monthly preference in React state.

When the PayPal flow is defined, use this boundary:

1. The React client requests an order from `POST /api/paypal/orders`.
2. Fastify validates the allowed amount and currency server-side.
3. Fastify requests an access token with `PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET` stored only as server environment variables.
4. The client approves the order in PayPal's hosted UI.
5. Fastify captures the approved order at `POST /api/paypal/orders/:id/capture` and verifies the returned status.
6. Webhook events are verified with the PayPal webhook ID before any donation record is trusted.

Before enabling PayPal, update the Content Security Policy in `server/index.mjs` only with the exact PayPal domains required by the selected SDK flow. Never place the PayPal client secret in `VITE_*` variables or any browser bundle.
