// Vercel turns this file into the address /api/contact.
import { handleContact } from '../server/contact.js';

export default async function handler(req, res) {
  const ip =
    String(req.headers['x-forwarded-for'] ?? '')
      .split(',')[0]
      .trim() || 'unknown';
  let body = null;
  try {
    body = req.body;
  } catch {
    // Vercel throws here when the JSON is broken. An empty body gives a clear validation error.
  }
  const { status, json } = await handleContact({ method: req.method, headers: req.headers, body, ip });
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(json);
}
