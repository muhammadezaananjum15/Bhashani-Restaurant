'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageSquare, Navigation, Info, Send, User, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '@/data/menuData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setSubmitError('Please fill in all required fields.');
      return;
    }
    if (formData.phone.replace(/\D/g, '').length < 9) {
      setSubmitError('Please enter a valid Pakistani phone number.');
      return;
    }

    setIsSubmitting(true);

    // Build a WhatsApp enquiry message and open it
    const waText = `*New Enquiry from Website*\n\n👤 *Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n📌 *Subject:* ${formData.subject || 'General Enquiry'}\n\n💬 *Message:*\n${formData.message}\n\n_(Sent via bhashanirestaurant.com)_`;
    const waUrl = `https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(waText)}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      setSubmitted(true);
      setIsSubmitting(false);
      setFormData({ name: '', phone: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        background: '#070c1a',
        paddingTop: '60px',
        paddingBottom: '100px',
        overflow: 'hidden',
      }}
    >
      {/* Ambient */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 15% 50%, rgba(184,21,34,0.07) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(212,163,89,0.06) 0%, transparent 50%)', pointerEvents: 'none' }} />

      <div className="container-custom" style={{ position: 'relative', zIndex: 10 }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '10px' }}>
            Find Us in Karachi
          </p>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#ffffff', fontWeight: 700, lineHeight: 1.1, marginBottom: '12px' }}>
            Location &amp; Contact
          </h2>
          <p style={{ color: '#64748b', maxWidth: '560px', margin: '0 auto', fontSize: '0.94rem', lineHeight: 1.65 }}>
            Visit our restaurant for dine-in and family takeaway, or send us a message and we&apos;ll reply on WhatsApp.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', marginTop: '20px' }}>
            <span style={{ flex: 1, maxWidth: '100px', height: '1px', background: 'rgba(212,163,89,0.25)' }} />
            <span style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>✦</span>
            <span style={{ flex: 1, maxWidth: '100px', height: '1px', background: 'rgba(212,163,89,0.25)' }} />
          </div>
        </div>

        {/* Two-column layout */}
        <div className="contact-layout">
          {/* ── Left: Info + Map ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Info card */}
            <div className="contact-info-card">
              <h3 className="font-serif" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', marginBottom: '4px' }}>
                {RESTAURANT_INFO.name}
              </h3>
              <p className="urdu-text" style={{ fontSize: '1rem', color: 'var(--gold)', marginBottom: '24px' }}>
                {RESTAURANT_INFO.urduName}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {[
                  {
                    icon: <MapPin size={18} />,
                    label: 'Physical Address',
                    value: RESTAURANT_INFO.address,
                    color: 'var(--gold)',
                    bg: 'rgba(212,163,89,0.1)',
                    border: 'rgba(212,163,89,0.25)',
                  },
                  {
                    icon: <Phone size={18} />,
                    label: 'Order Hotline & WhatsApp',
                    value: RESTAURANT_INFO.phone,
                    color: '#25d366',
                    bg: 'rgba(37,211,102,0.1)',
                    border: 'rgba(37,211,102,0.25)',
                    href: `tel:${RESTAURANT_INFO.phoneClean}`,
                  },
                  {
                    icon: <Clock size={18} />,
                    label: 'Service Hours',
                    value: RESTAURANT_INFO.hours,
                    color: '#94a3b8',
                    bg: 'rgba(255,255,255,0.04)',
                    border: 'rgba(255,255,255,0.08)',
                  },
                ].map((row) => (
                  <div key={row.label} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: row.bg,
                        border: `1px solid ${row.border}`,
                        color: row.color,
                        flexShrink: 0,
                      }}
                    >
                      {row.icon}
                    </div>
                    <div>
                      <p style={{ fontSize: '0.68rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, marginBottom: '3px' }}>
                        {row.label}
                      </p>
                      {row.href ? (
                        <a href={row.href} style={{ color: '#ffffff', fontWeight: 700, fontSize: '1rem', textDecoration: 'none' }}>
                          {row.value}
                        </a>
                      ) : (
                        <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.5 }}>{row.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery note */}
              <div style={{ marginTop: '24px', background: 'rgba(212,163,89,0.08)', border: '1px solid rgba(212,163,89,0.2)', borderRadius: '8px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Info size={16} style={{ color: 'var(--gold)', flexShrink: 0 }} />
                <span style={{ fontSize: '0.84rem', color: 'var(--gold-light)', fontWeight: 600 }}>{RESTAURANT_INFO.deliveryNote}</span>
              </div>

              {/* CTA buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
                <a href={`tel:${RESTAURANT_INFO.phoneClean}`} className="btn-solid-crimson" style={{ flex: 1, minWidth: '140px', justifyContent: 'center' }}>
                  <Phone size={15} /> <span>Call Hotline</span>
                </a>
                <a href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=Hello%20Bhashani%20Pakwan%20Center!`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp-subtle" style={{ flex: 1, minWidth: '140px', justifyContent: 'center' }}>
                  <MessageSquare size={15} /> <span>WhatsApp Order</span>
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="contact-map-card">
              <iframe
                title="Bhashani Pakwan Center Location"
                src="https://maps.google.com/maps?q=Akbar+Shaheed+Chowk+Sector+14+A+Orangi+Town+Karachi&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="260"
                style={{ border: 0, display: 'block', borderRadius: '10px 10px 0 0' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div style={{ padding: '14px 20px', background: 'rgba(12,20,43,0.95)', borderRadius: '0 0 10px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 700, marginBottom: '2px' }}>Akbar Shaheed Chowk</p>
                  <p style={{ fontSize: '0.82rem', color: '#64748b' }}>Sector 14/A, Orangi Town, Karachi</p>
                </div>
                <a href="https://maps.google.com/?q=Akbar+Shaheed+Chowk+Sector+14+A+Orangi+Town+Karachi" target="_blank" rel="noopener noreferrer" className="btn-outline-gold" style={{ padding: '7px 14px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                  <Navigation size={13} /> <span>Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: Enquiry Form ── */}
          <div className="contact-form-card">
            <div style={{ marginBottom: '28px' }}>
              <p style={{ color: 'var(--gold)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '8px' }}>
                Send a Message
              </p>
              <h3 className="font-serif" style={{ fontSize: '1.6rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.2, marginBottom: '8px' }}>
                Got a question or reservation?
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.6 }}>
                Fill in the form below and we&apos;ll reply on WhatsApp within minutes during service hours.
              </p>
            </div>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(37,211,102,0.12)', border: '1.5px solid rgba(37,211,102,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#25d366' }}>
                  <CheckCircle2 size={28} />
                </div>
                <h4 style={{ color: '#ffffff', fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Message Sent!</h4>
                <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: '320px', margin: '0 auto 24px' }}>
                  Your enquiry has been forwarded to our WhatsApp. We&apos;ll respond shortly during service hours (4 PM – 3 AM).
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline-gold"
                  style={{ padding: '10px 24px' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {submitError && (
                  <div className="form-error-banner">
                    <AlertCircle size={16} style={{ flexShrink: 0 }} />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Name + Phone */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">
                      Full Name <span style={{ color: 'var(--crimson)' }}>*</span>
                    </label>
                    <div className="form-input-wrap">
                      <User size={15} className="form-input-icon" />
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Tariq Ahmed"
                        required
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-phone">
                      Phone Number <span style={{ color: 'var(--crimson)' }}>*</span>
                    </label>
                    <div className="form-input-wrap">
                      <Phone size={15} className="form-input-icon" />
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="0314 5118338"
                        required
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Subject */}
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">Subject</label>
                  <div className="form-input-wrap">
                    <Mail size={15} className="form-input-icon" />
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-input form-select"
                    >
                      <option value="">Select a topic…</option>
                      <option value="Delivery Enquiry">Delivery Enquiry</option>
                      <option value="Table Reservation">Table Reservation</option>
                      <option value="Bulk / Catering Order">Bulk / Catering Order</option>
                      <option value="Menu Enquiry">Menu Enquiry</option>
                      <option value="Feedback / Complaint">Feedback / Complaint</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">
                    Message <span style={{ color: 'var(--crimson)' }}>*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us your order, delivery area, or any question…"
                    rows={5}
                    required
                    className="form-input form-textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-solid-crimson"
                  style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '0.94rem', marginTop: '4px', opacity: isSubmitting ? 0.75 : 1 }}
                >
                  {isSubmitting ? (
                    <span>Sending…</span>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send via WhatsApp</span>
                    </>
                  )}
                </button>

                <p style={{ textAlign: 'center', marginTop: '14px', fontSize: '0.78rem', color: '#475569' }}>
                  Clicking send will open WhatsApp with your message pre-filled.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
