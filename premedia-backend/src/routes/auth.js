import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma.js';
import { signAccessToken, signRefreshToken, verifyToken } from '../lib/auth.js';
import { serializeUser } from '../lib/serializers.js';

export async function authRoutes(fastify) {
  fastify.post('/register', async (request, reply) => {
    const { email, password, name } = request.body || {};

    if (!email?.trim() || !password || password.length < 6) {
      return reply.code(400).send({ error: 'Email and password (min 6 chars) are required' });
    }

    const existing = await prisma.user.findUnique({ where: { email: email.trim() } });
    if (existing) {
      return reply.code(409).send({ error: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email: email.trim(),
        passwordHash,
        name: name?.trim() || null,
        role: 'admin',
      },
    });

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    reply.setCookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return reply.code(201).send({
      data: {
        user: serializeUser(user),
        accessToken,
      },
    });
  });

  fastify.post('/login', async (request, reply) => {
    const { email, password } = request.body || {};

    if (!email?.trim() || !password) {
      return reply.code(400).send({ error: 'Email and password are required' });
    }

    const user = await prisma.user.findUnique({ where: { email: email.trim() } });
    if (!user) {
      return reply.code(401).send({ error: 'Invalid email or password' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return reply.code(401).send({ error: 'Invalid email or password' });
    }

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    reply.setCookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return {
      data: {
        user: serializeUser(user),
        accessToken,
      },
    };
  });

  fastify.post('/logout', async (_request, reply) => {
    reply.clearCookie('refreshToken', { path: '/' });
    return { data: { success: true } };
  });

  fastify.get('/me', async (request, reply) => {
    const user = await authenticateRequest(request, reply);
    if (!user) return;
    return { data: serializeUser(user) };
  });

  fastify.post('/refresh', async (request, reply) => {
    const token = request.cookies?.refreshToken;
    if (!token) {
      return reply.code(401).send({ error: 'Refresh token required' });
    }

    try {
      const payload = verifyToken(token);
      if (payload.type !== 'refresh') {
        return reply.code(401).send({ error: 'Invalid refresh token' });
      }

      const user = await prisma.user.findUnique({ where: { id: payload.sub } });
      if (!user) {
        return reply.code(401).send({ error: 'User not found' });
      }

      const accessToken = signAccessToken(user);
      return { data: { accessToken, user: serializeUser(user) } };
    } catch {
      return reply.code(401).send({ error: 'Invalid refresh token' });
    }
  });

  fastify.put('/password', async (request, reply) => {
    const user = await authenticateRequest(request, reply);
    if (!user) return;

    const { currentPassword, newPassword } = request.body || {};
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return reply.code(400).send({ error: 'Current password and new password (min 6 chars) are required' });
    }

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      return reply.code(401).send({ error: 'Current password is incorrect' });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    return { data: { success: true } };
  });
}

export async function authenticateRequest(request, reply) {
  const auth = request.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    reply.code(401).send({ error: 'Authentication required' });
    return null;
  }

  try {
    const payload = verifyToken(auth.slice(7));
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) {
      reply.code(401).send({ error: 'User not found' });
      return null;
    }
    return user;
  } catch {
    reply.code(401).send({ error: 'Invalid token' });
    return null;
  }
}

export function requireRole(role) {
  return async (request, reply) => {
    const user = await authenticateRequest(request, reply);
    if (!user) return;
    if (user.role !== role) {
      reply.code(403).send({ error: 'Forbidden' });
      return null;
    }
    request.user = user;
  };
}
