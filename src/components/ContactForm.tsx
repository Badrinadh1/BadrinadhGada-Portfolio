import { useRef, useState, type FormEvent } from 'react';
import { contactEmail, web3formsKey } from '../data/site';
import { primaryButtonClass, primaryButtonStyle } from './ContactButton';

type Field = 'name' | 'email' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Values>;
type Status = 'idle' | 'sending' | 'sent' | 'drafted' | 'failed';

const empty: Values = { name: '', email: '', message: '' };
const order: Field[] = ['name', 'email', 'message'];

function validate({ name, email, message }: Values): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!email.trim()) errors.email = 'Enter your email so I can reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Check the email, like name@example.com.';
  if (!message.trim()) errors.message = 'Write a short message.';
  return errors;
}

async function deliver({ name, email, message }: Values) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: web3formsKey,
      subject: `Portfolio message from ${name.trim()}`,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    }),
  });
  const result = (await response.json()) as { success?: boolean };
  if (!response.ok || !result.success) throw new Error('Message was not accepted');
}

function openDraft({ name, email, message }: Values) {
  const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
  const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()}\n${email.trim()}`);
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}

const inputClass =
  'w-full rounded-2xl border-2 bg-page px-4 py-3 text-base text-ink transition-colors duration-200 focus:border-ink focus:outline-none md:text-lg';

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const change = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== 'sending') setStatus('idle');
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = order.find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // A hidden field that only bots fill in.
    if (new FormData(event.currentTarget).get('website')) return;

    if (!web3formsKey) {
      openDraft(values);
      setStatus('drafted');
      return;
    }

    setStatus('sending');
    try {
      await deliver(values);
      setValues(empty);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    disabled: status === 'sending',
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    className: `${inputClass} ${errors[field] ? 'border-[rgb(var(--error))]' : 'border-ink/30'}`,
  });

  const label = (field: Field, text: string) => (
    <label htmlFor={`contact-${field}`} className="mb-2 block text-sm font-medium uppercase tracking-wide">
      {text}
    </label>
  );

  const error = (field: Field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="mt-2 text-sm text-[rgb(var(--error))]">
        {errors[field]}
      </p>
    );

  return (
    <form
      id="contact-form"
      ref={formRef}
      onSubmit={submit}
      noValidate
      className="w-full scroll-mt-8 rounded-[32px] border-2 border-ink bg-card p-5 text-left sm:rounded-[40px] sm:p-8 md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        <div>
          {label('name', 'Your name')}
          <input
            type="text"
            autoComplete="name"
            maxLength={100}
            {...fieldProps('name')}
            onChange={(event) => change('name', event.target.value)}
          />
          {error('name')}
        </div>
        <div>
          {label('email', 'Your email')}
          <input
            type="email"
            autoComplete="email"
            maxLength={200}
            {...fieldProps('email')}
            onChange={(event) => change('email', event.target.value)}
          />
          {error('email')}
        </div>
        <div className="sm:col-span-2">
          {label('message', 'Message')}
          <textarea
            rows={5}
            maxLength={4000}
            {...fieldProps('message')}
            onChange={(event) => change('message', event.target.value)}
          />
          {error('message')}
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`${primaryButtonClass} shrink-0 disabled:opacity-60`}
          style={primaryButtonStyle}
        >
          {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <p role="status" className="leading-snug">
          {status === 'sent' && 'Message sent. Thank you, I’ll reply by email.'}
          {status === 'drafted' && 'Your email app should open with the message ready. Press send there to finish.'}
          {status === 'failed' && (
            <span className="text-[rgb(var(--error))]">
              The message didn’t send. Try again, or email{' '}
              <a href={`mailto:${contactEmail}`} className="break-all underline">
                {contactEmail}
              </a>
              .
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
