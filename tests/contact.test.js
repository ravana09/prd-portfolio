import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleContact, tooMany, validate } from '../server/contact.js';

const good = { name: 'Asha', email: 'asha@example.com', message: 'Hello Pradeep' };
const env = { SMTP_USER: 'me@example.com', SMTP_PASS: 'x' };
const mailbox = () => {
  const sent = [];
  return { sent, sendMail: async (mail) => sent.push(mail) };
};
const post = (body, options = {}) => handleContact({ method: 'POST', body, ip: crypto.randomUUID(), ...options }, env, options.mailer ?? mailbox());

test('a valid message is sent, and replies go to the visitor', async () => {
  const mailer = mailbox();
  const result = await post(good, { mailer });
  assert.equal(result.status, 200);
  assert.equal(mailer.sent.length, 1);
  assert.equal(mailer.sent[0].to, 'me@example.com');
  assert.equal(mailer.sent[0].replyTo.address, 'asha@example.com');
  assert.match(mailer.sent[0].text, /Hello Pradeep/);
});

test('missing fields and bad emails are refused with a message for each field', async () => {
  const result = await post({ name: '', email: 'nope', message: ' ' });
  assert.equal(result.status, 422);
  assert.deepEqual(Object.keys(result.json.errors), ['name', 'email', 'message']);
  assert.equal((await post(null)).status, 422);
});

test('line breaks cannot be used to add email headers', () => {
  const { data } = validate({ ...good, name: 'Asha\r\nBcc: all@example.com' });
  assert.equal(data.name, 'Asha Bcc: all@example.com');
});

test('a filled hidden field looks like success but sends nothing', async () => {
  const mailer = mailbox();
  const result = await post({ ...good, company: 'spam' }, { mailer });
  assert.equal(result.status, 200);
  assert.equal(mailer.sent.length, 0);
});

test('other websites and other methods are refused', async () => {
  assert.equal((await post(good, { headers: { origin: 'https://evil.example', host: 'mine.example' } })).status, 403);
  assert.equal((await post(good, { headers: { origin: 'https://mine.example', host: 'mine.example' } })).status, 200);
  assert.equal((await post(good, { method: 'GET' })).status, 405);
});

test('the sixth message in ten minutes has to wait', () => {
  for (let i = 0; i < 5; i += 1) assert.equal(tooMany('1.2.3.4', 1000 + i), false);
  assert.equal(tooMany('1.2.3.4', 2000), true);
  assert.equal(tooMany('1.2.3.4', 1000 + 11 * 60 * 1000), false);
});

test('missing settings and failed sending are reported honestly', async () => {
  assert.equal((await handleContact({ method: 'POST', body: good, ip: 'a' }, {})).status, 503);
  const broken = {
    sendMail: async () => {
      throw new Error('no connection');
    },
  };
  assert.equal((await post(good, { mailer: broken })).status, 502);
});
