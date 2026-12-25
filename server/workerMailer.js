// Sends mail through SMTP on Cloudflare, where nodemailer cannot open connections.
// It takes the same message shape as nodemailer, so contact.js does not need to know which one runs.
import { WorkerMailer } from 'worker-mailer';

const person = (value) => (typeof value === 'string' ? value : { name: value.name, email: value.address });

export function workerMailer(env) {
  const port = Number(env.SMTP_PORT || 465);
  const options = {
    host: env.SMTP_HOST || 'smtp.gmail.com',
    port,
    // Port 465 uses TLS from the start. Other ports such as 587 upgrade to TLS after connecting.
    secure: port === 465,
    startTls: port !== 465,
    credentials: { username: env.SMTP_USER, password: env.SMTP_PASS },
    authType: ['plain', 'login'],
    socketTimeoutMs: 10000,
    responseTimeoutMs: 10000,
  };
  return {
    sendMail: (mail) =>
      WorkerMailer.send(options, {
        from: person(mail.from),
        to: person(mail.to),
        reply: mail.replyTo && person(mail.replyTo),
        subject: mail.subject,
        text: mail.text,
      }),
  };
}
