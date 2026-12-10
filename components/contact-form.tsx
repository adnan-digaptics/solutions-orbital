'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Copy, Mail } from 'lucide-react';
import { services } from '@/lib/content';

export default function ContactForm() {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const [service, setService] = useState('');
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('service');
    if (s && services.some((x) => x.slug === s)) setService(s);
  }, []);

  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setCopied(false);
        setDraft(
          [
            'New project inquiry',
            `Name: ${f.get('name')}`,
            `Email: ${f.get('email')}`,
            `Company: ${f.get('company') || 'Not provided'}`,
            `Service: ${services.find((s) => s.slug === f.get('service'))?.title || 'Not sure yet'}`,
            `Budget: ${f.get('budget')}`,
            `Project: ${f.get('message')}`,
          ].join('\n')
        );
      }}
    >
      <div className="form-row">
        <label>
          Full name *
          <input name="name" required autoComplete="name" placeholder="Your name" />
        </label>
        <label>
          Work email *
          <input type="email" name="email" required autoComplete="email" placeholder="you@company.com" />
        </label>
      </div>
      <label>
        Company
        <input name="company" autoComplete="organization" placeholder="Business name" />
      </label>
      <div className="form-row">
        <label>
          Service
          <select name="service" value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Budget (PKR)
          <select name="budget" defaultValue="To be discussed">
            <option>To be discussed</option>
            <option>Under 100,000</option>
            <option>100,000–300,000</option>
            <option>300,000–1,000,000</option>
            <option>1,000,000+</option>
          </select>
        </label>
      </div>
      <label>
        Tell us about your project *
        <textarea name="message" required rows={5} placeholder="What would you like to achieve?" />
      </label>
      <p className="form-note">
        This form prepares your message in your browser. Choose email or WhatsApp to send it. Nothing is
        transmitted automatically.
      </p>
      <button type="submit" className="button primary">
        Prepare inquiry <ArrowUpRight size={18} />
      </button>
      {draft && (
        <div className="draft" aria-live="polite">
          <h3>Your inquiry is ready</h3>
          <pre>{draft}</pre>
          <div className="hero-actions">
            {email && (
              <a
                className="button primary"
                href={`mailto:${email}?subject=${encodeURIComponent('New project inquiry')}&body=${encodeURIComponent(draft)}`}
              >
                <Mail size={17} /> Open email
              </a>
            )}
            {wa && (
              <a
                className="button secondary"
                href={`https://wa.me/${wa}?text=${encodeURIComponent(draft)}`}
                target="_blank"
                rel="noreferrer"
              >
                Open WhatsApp
              </a>
            )}
            <button
              type="button"
              className="button secondary"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              <Copy size={16} />
              {copied ? 'Copied' : 'Copy inquiry'}
            </button>
          </div>
          {!email && !wa && (
            <p className="form-note">Direct sending is not configured yet. Copy your inquiry and send it to us.</p>
          )}
        </div>
      )}
    </form>
  );
}
