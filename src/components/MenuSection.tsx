'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Search, Plus, Check, MessageCircle } from 'lucide-react';
import { MENU_ITEMS, CATEGORIES, MenuItem, RESTAURANT_INFO } from '@/data/menuData';
import { useCart } from '@/context/CartContext';

interface MenuSectionProps {
  isPage?: boolean;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ isPage = false }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, { label: string; price: number }>>({});
  const [addedItemEffect, setAddedItemEffect] = useState<string | null>(null);
  const catBar = useRef<HTMLDivElement>(null);

  const { addToCart } = useCart();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' ? true : item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleSizeChange = (itemId: string, size: { label: string; price: number }) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: size }));
  };

  const handleAddToCart = (item: MenuItem) => {
    const size = item.sizes ? selectedSizes[item.id] || item.sizes[0] : undefined;
    addToCart(item, size);
    setAddedItemEffect(item.id);
    setTimeout(() => setAddedItemEffect(null), 1200);
  };

  return (
    <section
      className="menu-section"
      style={{
        position: 'relative',
        backgroundColor: '#ffffff',
        paddingTop: isPage ? '40px' : '32px',
        paddingBottom: '80px',
      }}
    >
      <div className="container-custom" style={{ position: 'relative', zIndex: 10 }}>
        {/* ── Section header ── */}
        {!isPage && (
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <p
              style={{
                color: 'var(--crimson, #b81522)',
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Curated Culinary Selection
            </p>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: '#151515',
                fontWeight: 700,
                lineHeight: 1.1,
                marginBottom: '10px',
              }}
            >
              Restaurant Menu &amp; Rates
            </h2>
            <p
              style={{
                color: '#646059',
                maxWidth: '560px',
                margin: '0 auto',
                fontSize: '0.94rem',
                lineHeight: 1.65,
              }}
            >
              Prepared fresh to order with live charcoal grilling, authentic Karachi spice blends, and the finest halal cuts.
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                justifyContent: 'center',
                marginTop: '18px',
              }}
            >
              <span style={{ flex: 1, maxWidth: '100px', height: '1px', background: '#e2ded8' }} />
              <span style={{ color: 'var(--crimson, #b81522)', fontSize: '0.85rem' }}>✦ ❖ ✦</span>
              <span style={{ flex: 1, maxWidth: '100px', height: '1px', background: '#e2ded8' }} />
            </div>
          </div>
        )}

        {/* ── Search bar ── */}
        <div style={{ maxWidth: '560px', margin: '0 auto 28px' }}>
          <div className="menu-search-wrap">
            <Search size={18} style={{ color: '#78716c', marginRight: '10px', flexShrink: 0 }} aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes — biryani, karahi, burger, roll…"
              aria-label="Search menu dishes"
              className="menu-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#78716c',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  flexShrink: 0,
                  padding: '4px 8px',
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* ── Category pills ── */}
        <div
          ref={catBar}
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '4px',
            marginBottom: '36px',
          }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isActive}
                className={isActive ? 'menu-cat-pill menu-cat-pill--active' : 'menu-cat-pill'}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* ── Results meta ── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span style={{ color: '#646059', fontSize: '0.86rem', fontWeight: 500 }}>
            {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} available
          </span>
          {searchQuery && (
            <span style={{ color: 'var(--crimson, #b81522)', fontSize: '0.86rem', fontWeight: 600 }}>
              Showing results for &ldquo;{searchQuery}&rdquo;
            </span>
          )}
        </div>

        {/* ── Menu grid ── */}
        {filteredItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 20px', color: '#646059' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>No dishes found for &ldquo;{searchQuery}&rdquo;.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              style={{ marginTop: '12px', background: 'none', border: 'none', color: 'var(--crimson, #b81522)', cursor: 'pointer', fontSize: '0.92rem', fontWeight: 600, textDecoration: 'underline' }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="menu-items-grid">
            {filteredItems.map((item) => {
              const currentSize = item.sizes ? selectedSizes[item.id] || item.sizes[0] : undefined;
              const displayPrice = currentSize ? currentSize.price : item.price;
              const isJustAdded = addedItemEffect === item.id;

              return (
                <article key={item.id} className="food-card">
                  {/* Food image */}
                  <div className="food-card__img-wrap">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="food-card__img"
                      sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    />
                    {/* gradient overlay */}
                    <div className="food-card__img-fade" aria-hidden="true" />

                  </div>

                  {/* Card body */}
                  <div className="food-card__body">
                    <h3 className="food-card__name">{item.name}</h3>
                    <p className="food-card__desc">{item.description}</p>

                    {/* Size selector */}
                    <div className={item.sizes ? 'food-card__sizes' : 'food-card__sizes food-card__sizes--empty'}>
                      {item.sizes ? item.sizes.map((s) => {
                          const isSelected = currentSize?.label === s.label;
                          return (
                            <button
                              key={s.label}
                              type="button"
                              onClick={() => handleSizeChange(item.id, s)}
                              className={isSelected ? 'food-card__size-btn food-card__size-btn--active' : 'food-card__size-btn'}
                            >
                              {s.label}
                            </button>
                          );
                        }) : <span aria-hidden="true" />}
                    </div>

                    {/* Price + actions footer */}
                    <div className="food-card__footer">
                      <div className="food-card__price">
                        <span className="food-card__price-currency">PKR</span>
                        <span className="food-card__price-amount">{displayPrice.toLocaleString()}</span>
                        {item.originalPrice && (
                          <span className="food-card__price-was">
                            {item.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      <div className="food-card__actions">
                        {/* WhatsApp quick order */}
                        <a
                          href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=Hello%20Bhashani!%20I%20want%20to%20order%20${encodeURIComponent(item.name)}${currentSize ? `%20(${currentSize.label})` : ''}%20PKR%20${displayPrice}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="food-card__wa-btn"
                          title="Order on WhatsApp"
                          aria-label={`Order ${item.name} on WhatsApp`}
                        >
                          <MessageCircle size={15} />
                        </a>

                        {/* Add to cart */}
                        <button
                          type="button"
                          onClick={() => handleAddToCart(item)}
                          className={isJustAdded ? 'food-card__add-btn food-card__add-btn--added' : 'food-card__add-btn'}
                          aria-label={`Add ${item.name} to cart`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check size={14} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus size={14} />
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
