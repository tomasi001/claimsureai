'use client';

import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      practice: (form.elements.namedItem('practice') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" placeholder="Dr. Jane Smith" required />
      </div>
      <div className="form-group">
        <label htmlFor="practice">Practice name</label>
        <input id="practice" name="practice" type="text" placeholder="Northern Beaches Radiology" required />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="jane@practice.com.au" required />
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone (optional)</label>
        <input id="phone" name="phone" type="tel" placeholder="04XX XXX XXX" />
      </div>
      <div className="form-group">
        <label htmlFor="message">Tell us about your practice</label>
        <textarea id="message" name="message" placeholder="e.g. We're a 4-radiologist practice doing CT, MRI, and ultrasound..." />
      </div>
      <button type="submit" className="submit-btn" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : 'Request Free Review'}
      </button>
      {status === 'success' && (
        <div className="form-success">Thanks! We&apos;ll be in touch within 24 hours.</div>
      )}
      {status === 'error' && (
        <div className="form-error">Something went wrong. Please email us directly at claimsureai@gmail.com</div>
      )}
    </form>
  );
}
