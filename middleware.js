import { next } from '@vercel/functions';

// Basic Auth: isi MAP_USER dan MAP_PASS di Vercel (Settings > Environment Variables).
// Bila belum diisi, semua akses ditolak (aman secara default).
export const config = { matcher: ['/(.*)'] };

export default function middleware(request) {
  const user = process.env.MAP_USER;
  const pass = process.env.MAP_PASS;
  const header = request.headers.get('authorization') || '';
  if (user && pass && header.startsWith('Basic ')) {
    const [u, ...p] = atob(header.slice(6)).split(':');
    if (u === user && p.join(':') === pass) return next();
  }
  return new Response('Perlu login', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Peta Andela"' },
  });
}
