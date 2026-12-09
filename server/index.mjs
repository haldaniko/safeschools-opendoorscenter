import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import fastifyStatic from '@fastify/static';

const port = Number.parseInt(process.env.APP_PORT ?? '3000', 10);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('APP_PORT must be an integer between 1 and 65535');
}

const app = Fastify({
  logger: process.env.NODE_ENV !== 'test',
  bodyLimit: 64 * 1024,
  trustProxy: process.env.TRUST_PROXY !== 'false',
  requestTimeout: 10_000,
  keepAliveTimeout: 72_000,
});

await app.register(helmet, {
  global: true,
  crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      childSrc: ["'self'", 'https://*.paypal.com', 'https://*.paypalobjects.com'],
      connectSrc: ["'self'", 'https://*.paypal.com', 'https://*.paypalobjects.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'https://*.paypalobjects.com', 'data:'],
      formAction: ["'self'", 'https://*.paypal.com'],
      frameAncestors: ["'none'"],
      frameSrc: ["'self'", 'https://*.paypal.com', 'https://*.paypalobjects.com'],
      imgSrc: ["'self'", 'data:', 'https://*.paypal.com', 'https://*.paypalobjects.com'],
      objectSrc: ["'none'"],
      scriptSrc: ["'self'", "'unsafe-inline'", 'https://*.paypal.com', 'https://*.paypalobjects.com'],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://*.paypal.com', 'https://*.paypalobjects.com'],
      upgradeInsecureRequests: [],
    },
  },
  crossOriginEmbedderPolicy: false,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
});

app.addHook('onRequest', async (_request, reply) => {
  reply.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(self "https://www.paypal.com")');
});

app.addHook('onSend', async (request, reply, payload) => {
  if (request.url === '/' || request.url.endsWith('.html')) {
    reply.header('Cache-Control', 'no-store');
  } else if (request.url.startsWith('/assets/')) {
    reply.header('Cache-Control', 'public, max-age=604800, immutable');
  }
  return payload;
});

const root = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
await app.register(fastifyStatic, {
  root,
  prefix: '/',
  cacheControl: false,
});

app.get('/healthz', async () => ({ status: 'ok' }));

app.setNotFoundHandler((request, reply) => {
  if (request.method === 'GET' && !request.url.startsWith('/api/')) {
    return reply.header('Cache-Control', 'no-store').sendFile('index.html');
  }
  return reply.code(404).send({ error: 'Not Found' });
});

await app.listen({ host: '0.0.0.0', port });
