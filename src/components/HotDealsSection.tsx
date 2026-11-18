'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, ShoppingBag, MessageCircle } from 'lucide-react';
import { MENU_ITEMS, MenuItem, RESTAURANT_INFO } from '@/data/menuData';
import { useCart } from '@/context/CartContext';

interface HotDealsProps {
  isPage?: boolean;
}

export const HotDealsSection: React.FC<HotDealsProps> = ({ isPage = false }) => {
  const { addToCart } = useCart();
  const [addedDealId, setAddedDealId] = useState<string | null>(null);
  const deals = MENU_ITEMS.filter((item) => item.category === 'deals');

  const handleAddDeal = (deal: MenuItem) => {
    addToCart(deal);
    setAddedDealId(deal.id);
    setTimeout(() => setAddedDealId(null), 1200);
  };

  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: '#faf8f5',
        paddingTop: isPage ? '48px' : '40px',
        paddingBottom: '80px',
        overflow: 'hidden',
      }}
    >
      <div className="container-custom" style={{ position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <p
            style={{
              color: 'var(--crimson, #b81522)',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}
          >
            Signature Family Bundles
          </p>

          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              color: '#151515',
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: '12px',
            }}
          >
            Hot Deals &amp; Value Feasts
          </h2>

          <p
            style={{
              color: '#646059',
              maxWidth: '580px',
              margin: '0 auto',
              fontSize: '0.96rem',
              lineHeight: 1.7,
            }}
          >
            Curated combos featuring signature crispy Zinger burgers, tender broast, juicy beef burgers, club sandwiches, and chilled beverages.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', marginTop: '18px' }}>
            <span style={{ flex: 1, maxWidth: '100px', height: '1px', background: '#e2ded8' }} />
            <span style={{ color: 'var(--crimson, #b81522)', fontSize: '0.85rem' }}>✦ ❖ ✦</span>
            <span style={{ flex: 1, maxWidth: '100px', height: '1px', background: '#e2ded8' }} />
          </div>
        </div>

        {/* Deals Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '24px',
          }}
        >
          {deals.map((deal) => {
            const isJustAdded = addedDealId === deal.id;

            return (
              <div
                key={deal.id}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e7e5e0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 4px 18px rgba(0, 0, 0, 0.05)',
                  transition: 'transform 0.28s ease, box-shadow 0.28s ease',
                }}
              >
                {/* Card Banner */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#151515',
                    padding: '12px 18px',
                    borderBottom: '1px solid #262626',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: 'var(--crimson, #b81522)',
                        fontSize: '0.74rem',
                        fontWeight: 900,
                        color: '#ffffff',
                        lineHeight: 1,
                      }}
                    >
                      {String(deal.dealNumber).padStart(2, '0')}
                    </div>
                    <span
                      style={{
                        color: '#f1f5f9',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                      }}
                    >
                      HOT DEAL
                    </span>
                  </div>

                  <div
                    style={{
                      color: '#fbbf24',
                      fontWeight: 800,
                      fontSize: '1.24rem',
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '4px',
                    }}
                  >
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8' }}>PKR</span>
                    {deal.price.toLocaleString()}
                  </div>
                </div>

                {/* Deal Image */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '200px',
                    backgroundColor: '#f7f5f0',
                    overflow: 'hidden',
                    borderBottom: '1px solid #edebe6',
                  }}
                >
                  <Image
                    src={deal.image}
                    alt={deal.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Body */}
                <div style={{ padding: '20px 22px 22px', flex: 1, display: 'flex', flexDirection: 'column', background: '#ffffff' }}>
                  <h3
                    style={{
                      color: '#151515',
                      fontSize: '1.12rem',
                      fontWeight: 800,
                      marginBottom: '8px',
                      letterSpacing: '-0.01em',
                      lineHeight: 1.3,
                    }}
                  >
                    {deal.name}
                  </h3>

                  <p
                    style={{
                      color: '#646059',
                      fontSize: '0.86rem',
                      lineHeight: 1.6,
                      marginBottom: '16px',
                    }}
                  >
                    {deal.description}
                  </p>

                  {/* Items Breakdown with high-contrast readable text */}
                  {deal.includes && deal.includes.length > 0 && (
                    <div
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        marginBottom: '20px',
                      }}
                    >
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', margin: 0, padding: 0 }}>
                        {deal.includes.map((inc, i) => (
                          <li
                            key={i}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              fontSize: '0.86rem',
                              color: '#1e293b',
                              fontWeight: 600,
                            }}
                          >
                            <div
                              style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                background: '#fee2e2',
                                border: '1px solid #fca5a5',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                              }}
                            >
                              <Check size={11} style={{ color: '#b81522' }} />
                            </div>
                            <span style={{ color: '#1e293b', fontWeight: 600 }}>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Buttons */}
                  <div style={{ marginTop: 'auto', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={() => handleAddDeal(deal)}
                      style={{
                        flex: 1,
                        padding: '11px 16px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        backgroundColor: isJustAdded ? '#16a34a' : '#151515',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        transition: 'background-color 0.2s, transform 0.2s',
                        minHeight: '44px',
                      }}
                    >
                      {isJustAdded ? (
                        <>
                          <Check size={16} />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={16} />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=Hello%20Bhashani!%20I%20want%20to%20order%20${encodeURIComponent(deal.name)}%20for%20PKR%20${deal.price}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Order on WhatsApp"
                      aria-label={`Order ${deal.name} on WhatsApp`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '44px',
                        height: '44px',
                        borderRadius: '8px',
                        border: '1.5px solid #86efac',
                        background: '#f0fdf4',
                        color: '#16a34a',
                        textDecoration: 'none',
                        flexShrink: 0,
                        transition: 'background 0.2s, border-color 0.2s',
                      }}
                    >
                      <MessageCircle size={18} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
