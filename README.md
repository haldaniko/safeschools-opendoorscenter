# Safe at School

React landing page served by a security-hardened Fastify server. It is designed to sit behind an external Nginx reverse proxy.

## Docker

```bash
docker compose up --build -d
```

The service binds to loopback only at <http://127.0.0.1:3000>. Set another host port when needed:

```bash
HOST_PORT=8080 docker compose up --build -d
```

External Nginx can proxy to `http://127.0.0.1:3000`.

## Local development

```bash
corepack pnpm install
corepack pnpm run dev
```

Production verification:

```bash
corepack pnpm run build
corepack pnpm start
```

An external Nginx example is available at `deploy/nginx-site.conf.example`.
The planned server-side payment boundary is documented in `docs/paypal-integration.md`.

## Security and future PayPal integration

- Fastify adds CSP, anti-framing, MIME-sniffing protection and a strict referrer policy.
- The runtime container uses a non-root user and `no-new-privileges`.
- The published port listens on `127.0.0.1` so the external Nginx remains the public entry point.
- Donation selection is UI-only. No payment is processed.
- A future PayPal integration should create and capture orders server-side under `/api/paypal/*`; client secrets must never be placed in the React bundle.
