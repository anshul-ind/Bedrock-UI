import type { APIRoute } from 'astro';
import { auth, ensureAuthReady } from '../../../lib/auth.server';

export const prerender = false;

export const ALL: APIRoute = async (ctx) => {
  await ensureAuthReady();
  return auth.handler(ctx.request);
};
