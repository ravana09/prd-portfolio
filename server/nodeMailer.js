// Sends mail through SMTP with nodemailer. Used on Vercel and by "npm run dev" / "npm run preview".
import nodemailer from 'nodemailer';

let transport;
export function nodeMailer(env) {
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
