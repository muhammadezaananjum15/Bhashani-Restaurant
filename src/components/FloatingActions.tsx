'use client';

import React from 'react';
import { MessageCircle, ShoppingBag, Bot, X, Send } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { RESTAURANT_INFO } from '@/data/menuData';
import { useCart } from '@/context/CartContext';

export const FloatingActions: React.FC = () => {
  const { totalItems, subtotal, setIsCartOpen } = useCart();
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState('Welcome to Bhashani Pakwan Center. Ask about our menu, deals, or opening hours.');

  return (
    <>
      <div style={{ position: 'fixed', right: 24, bottom: totalItems ? 146 : 88, zIndex: 960 }}>
        {chatOpen && <div role="dialog" aria-label="Restaurant chat assistant" className="prestige-card" style={{ width: 'min(340px, calc(100vw - 36px))', padding: 18, marginBottom: 12, background: '#101a2c', boxShadow: '0 18px 50px rgba(0,0,0,.5)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}><strong>Restaurant assistant</strong><button aria-label="Close chat" onClick={() => setChatOpen(false)} style={{ color: 'white', background: 'none', border: 0 }}><X size={18} /></button></div>
          <p style={{ minHeight: 60, color: 'var(--text-secondary)', fontSize: '.9rem', marginBottom: 12 }}>{reply}</p>
          <form onSubmit={(event) => { event.preventDefault(); const q = question.toLowerCase(); setReply(q.includes('hour') || q.includes('open') ? `We are open ${RESTAURANT_INFO.hours}.` : q.includes('deal') ? 'Explore today’s bundles on our Hot Deals page.' : 'Browse our full menu and current prices online, or contact us on WhatsApp for help.'); setQuestion(''); }} style={{ display: 'flex', gap: 8 }}>
            <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask us something" aria-label="Message" className="auth-input" />
            <button aria-label="Send message" className="btn-solid-crimson" style={{ padding: 10 }}><Send size={16} /></button>
          </form>
          <Link href="/menu" onClick={() => setChatOpen(false)} style={{ display: 'inline-block', color: 'var(--gold-light)', marginTop: 10, fontSize: '.85rem' }}>Browse menu</Link>
        </div>}
        <button type="button" onClick={() => setChatOpen((value) => !value)} aria-label={chatOpen ? 'Close assistant' : 'Open restaurant assistant'} style={{ width: 48, height: 48, borderRadius: '50%', border: '1px solid rgba(255,255,255,.2)', color: 'white', background: '#263a34', display: 'grid', placeItems: 'center', marginLeft: 'auto', cursor: 'pointer', boxShadow: '0 8px 22px rgba(0,0,0,.4)' }}><Bot size={22} /></button>
      </div>
      {/* Bottom Floating Bar when items in Cart */}
      {totalItems > 0 && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 990,
            width: 'calc(100% - 32px)',
            maxWidth: '460px',
          }}
        >
          <div
            onClick={() => setIsCartOpen(true)}
            style={{
              backgroundColor: '#b81522',
              borderRadius: '8px',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
              cursor: 'pointer',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.25)',
                  borderRadius: '4px',
                  padding: '2px 8px',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                }}
              >
                {totalItems} items
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                Rs. {subtotal}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.88rem' }}>
              <span>View Order</span>
              <ShoppingBag size={16} />
            </div>
          </div>
        </div>
      )}

      {/* Understated WhatsApp Action Button */}
      <div
        style={{
          position: 'fixed',
          bottom: totalItems > 0 ? '80px' : '24px',
          right: '24px',
          zIndex: 950,
        }}
      >
        <a
          href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=Hello%20Bhashani%20Pakwan%20Center!`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: '#1a6f44',
            boxShadow: '0 4px 18px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            textDecoration: 'none',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            transition: 'transform 0.2s ease',
          }}
          title="Chat on WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </>
  );
};
