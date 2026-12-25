import { useState } from 'react';
import { site } from '../data/site.js';

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', maxLength: 80 },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email', maxLength: 160 },
  { name: 'message', label: 'Message', rows: 5, maxLength: 4000 },
];

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed
  const [errors, setErrors] = useState({});
  const [problem, setProblem] = useState('');

  const send = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    setErrors({});
    setProblem('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) {
        form.reset();
        setStatus('sent');
        return;
      }
      if (result.errors) {
        setErrors(result.errors);
        setStatus('idle');
        form.elements[Object.keys(result.errors)[0]]?.focus();
        return;
      }
      setProblem(result.error ?? 'The message could not be sent.');
      setStatus('failed');
    } catch {
      setProblem('The message could not be sent. Check your connection.');
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form sent" role="status">
        <h3>Message sent</h3>
        <p>Thank you for writing. I will reply to the email address you gave.</p>
        <button className="link" type="button" onClick={() => setStatus('idle')}>
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={send} noValidate>
      <h3>Write to me</h3>
      {fields.map(({ name, label, rows, ...input }) => {
        const Field = rows ? 'textarea' : 'input';
        return (
          <div key={name}>
            <label htmlFor={`contact-${name}`}>{label}</label>
            <Field
              id={`contact-${name}`}
              name={name}
              rows={rows}
              {...input}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `error-${name}` : undefined}
            />
            {errors[name] && (
              <p className="error" id={`error-${name}`}>
                {errors[name]}
              </p>
            )}
          </div>
        );
      })}
      <div className="trap" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send message'}
      </button>
      <p className="error" role="alert">
        {status === 'failed' && (
          <>
            {problem} You can also write to <a href={`mailto:${site.email}`}>{site.email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
