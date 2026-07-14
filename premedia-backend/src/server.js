import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import cookie from '@fastify/cookie';
import multipart from '@fastify/multipart';
import fastifyStatic from '@fastify/static';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { publicRoutes } from './routes/public.js';
import { authRoutes } from './routes/auth.js';
import { adminRoutes } from './routes/admin.js';
import { ensureUploadDir } from './lib/upload.js';
import { startPublishScheduler } from './lib/scheduler.js';
import { ogRoutes } from './routes/og.js';
import { seoRoutes } from './routes/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = parseInt(process.env.PORT || '3000', 10);
const origins = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim());
const adminDist = path.join(__dirname, '../admin/dist');
const adminIndex = path.join(adminDist, 'index.html');

const fastify = Fastify({ logger: true });

await fastify.register(cors, { origin: origins, credentials: true });
await fastify.register(cookie);
await fastify.register(multipart, { limits: { fileSize: 5 * 1024 * 1024 } });

ensureUploadDir();

await fastify.register(fastifyStatic, {
  root: path.join(__dirname, '../uploads'),
  prefix: '/uploads/',
  decorateReply: false,
});

fastify.get('/health', async () => ({ status: 'ok' }));

await fastify.register(publicRoutes, { prefix: '/api/v1' });
await fastify.register(authRoutes, { prefix: '/api/v1/auth' });
await fastify.register(adminRoutes, { prefix: '/api/v1/admin' });
await fastify.register(seoRoutes);
await fastify.register(ogRoutes);

if (fs.existsSync(adminDist)) {
  await fastify.register(fastifyStatic, {
    root: path.join(adminDist, 'assets'),
    prefix: '/admin/assets/',
  });

  fastify.get('/admin', async (_request, reply) => reply.redirect('/admin/'));

  fastify.get('/admin/', async (_request, reply) => reply.type('text/html').send(fs.readFileSync(adminIndex)));

  fastify.get('/admin/*', async (_request, reply) => {
    return reply.type('text/html').send(fs.readFileSync(adminIndex));
  });
}

try {
  await fastify.listen({ port: PORT, host: '0.0.0.0' });
  startPublishScheduler();
  console.log(`Server running at http://localhost:${PORT}`);
  if (fs.existsSync(adminDist)) {
    console.log(`Admin panel at http://localhost:${PORT}/admin/`);
  }
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
