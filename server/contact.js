import nodemailer from 'nodemailer';

const LIMITS = { name: 80, email: 160, message: 4000 };
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

const oneLine = (value) =>
  String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();

export function validate(body) {
  const data = {
    name: oneLine(body?.name),
    email: oneLine(body?.email),
    message: String(body?.message ?? '').trim(),
  };
  const errors = {};
  if (!data.name) errors.name = 'Add your name.';
  else if (data.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;
  if (!EMAIL.test(data.email) || data.email.length > LIMITS.email) errors.email = 'Add an email I can reply to, like name@company.com.';
  if (!data.message) errors.message = 'Write a short message.';
  else if (data.message.length > LIMITS.message) errors.message = `Keep the message under ${LIMITS.message} characters.`;
  return { data, errors, ok: Object.keys(errors).length === 0 };
}

// Simple brake on repeated messages. It lives in memory, so each server instance counts for itself.
export function tooMany(ip, now = Date.now()) {
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  if (recent.size > 5000) recent.delete(recent.keys().next().value);
  return false;
}

function sameSite(headers) {
  if (!headers.origin) return true;
  try {
    return new URL(headers.origin).host === (headers['x-forwarded-host'] ?? headers.host);
  } catch {
    return false;
  }
}

let transport;
function getTransport(env) {
  const port = Number(env.SMTP_PORT || 465);
  transport ??= nodemailer.createTransport({
    host: env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
  return transport;
}

export async function handleContact({ method, headers = {}, body, ip = 'unknown' }, env = process.env, mailer) {
  if (method !== 'POST') return { status: 405, json: { error: 'Use POST.' } };
  if (!sameSite(headers)) return { status: 403, json: { error: 'This form only works on the portfolio site.' } };
  // People never see the "company" field. If it is filled in, a bot did it: say OK and send nothing.
  if (body?.company) return { status: 200, json: { ok: true } };

  const { data, errors, ok } = validate(body);
  if (!ok) return { status: 422, json: { errors } };
  if (tooMany(ip)) return { status: 429, json: { error: 'That is a lot of messages. Please try again in 10 minutes.' } };
  if (!mailer && !(env.SMTP_USER && env.SMTP_PASS)) {
    console.error('Contact form: SMTP_USER and SMTP_PASS are not set.');
    return { status: 503, json: { error: 'The form is not set up yet.' } };
  }

  try {
    await (mailer ?? getTransport(env)).sendMail({
      from: { name: 'Portfolio contact form', address: env.SMTP_USER },
      to: env.CONTACT_TO || env.SMTP_USER,
      replyTo: { name: data.name, address: data.email },
      subject: `Portfolio message from ${data.name}`,
      text: `${data.message}\n\n--\n${data.name}\n${data.email}`,
    });
    return { status: 200, json: { ok: true } };
  } catch (error) {
    console.error('Contact form: sending failed.', error.code ?? error.message);
    return { status: 502, json: { error: 'The message could not be sent.' } };
  }
}
