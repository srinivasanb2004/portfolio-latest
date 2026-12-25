'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, ArrowUpRight, Send } from 'lucide-react';
import profile from './Profile.module.css';
import styles from './Contact.module.css';

export default function ContactSection() {
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setIsSubmitting(true);
    setIsError(false);
    setStatus('Sending your message…');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(15000),
      });
      const data = await response.json();
      const sent = response.ok && data.success;
      setIsError(!sent);
      setStatus(data.message || 'Unable to confirm delivery. Please email me directly.');
      if (sent) form.reset();
    } catch {
      setIsError(true);
      setStatus('Unable to confirm delivery. Please email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={profile.section}>
      <div className={`orbit-width ${styles.contact}`}>
        <div>
          <p className={profile.label}>Contact</p>
          <h2 className={profile.title}>Get in touch<span>.</span></h2>
          <p className={profile.copy}>I’m open to full-time roles, internships and freelance projects. Tell me about the role or what you’d like to build.</p>
          <address>
            <a href="mailto:bsrinivasan2004@gmail.com"><Mail size={18} /> bsrinivasan2004@gmail.com</a>
            <a href="tel:+916381296152"><Phone size={18} /> +91 63812 96152</a>
            <p><MapPin size={18} /> Coimbatore, Tamil Nadu, India</p>
          </address>
          <div className={styles.social}>
            <a href="https://www.linkedin.com/in/srinivasan2004/">LinkedIn <ArrowUpRight size={15} /></a>
            <a href="https://github.com/Srinivasanb2004">GitHub <ArrowUpRight size={15} /></a>
            <a href="https://wa.me/916381296152?text=Hi%20Srinivasan,%20I%20saw%20your%20portfolio.">WhatsApp <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <form className="content-reveal" onSubmit={handleSubmit} aria-label="Contact Srinivasan">
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} readOnly={isSubmitting} /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} readOnly={isSubmitting} /></label>
          <label>Message<textarea name="message" rows={5} required maxLength={4000} readOnly={isSubmitting} /></label>
          <button disabled={isSubmitting}>Send message <Send size={16} /></button>
          <p role="status" aria-live="polite" data-error={isError}>{status}</p>
        </form>
      </div>
    </div>
  );
}
