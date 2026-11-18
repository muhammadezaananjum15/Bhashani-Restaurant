'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, ShoppingBag, X, User, LogIn, UserCheck, Flame, ClipboardList } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { RESTAURANT_INFO } from '@/data/menuData';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Deals', href: '/deals' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const { user, userProfile, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setVisible(y < 90 || y < lastY || open);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return (
    <header className={`site-header md-header ${scrolled ? 'is-scrolled' : ''} ${visible ? 'is-visible' : 'is-hidden'}`}>
      <div className="md-nav-inner">
        <Link className="md-brand" href="/" aria-label="Bhashani Restaurant home">
          <span className="md-brand-mark"><Image src="/images/logo.png" alt="Bhashani" fill sizes="44px" priority /></span>
          <span className="md-brand-copy">
            <b>Bhashani</b>
            <small>Restaurant · Karachi</small>
          </span>
        </Link>

        <nav className="md-nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className={pathname === link.href ? 'active' : ''}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md-nav-actions">
          {/* Customer Auth / Profile Pill — hidden on mobile (shown in drawer instead) */}
          {user ? (
            <div className="md-auth-desktop" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>              <Link
                href="/account"
                className="md-account-pill"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '20px',
                  background: 'rgba(212, 163, 89, 0.12)',
                  border: '1px solid rgba(212, 163, 89, 0.35)',
                  color: 'var(--gold-light, #f3cf8a)',
                  textDecoration: 'none',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  transition: 'all 0.2s ease',
                }}
                title="Customer Profile & Settings"
              >
                <User size={14} />
                <span style={{ maxWidth: '110px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {userProfile?.name?.split(' ')[0] || 'Profile'}
                </span>
              </Link>
              <Link
                href="/orders"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  color: 'var(--text-secondary)',
                  padding: '6px',
                }}
                title="Order History"
              >
                <ClipboardList size={16} />
              </Link>
            </div>
          ) : (
            <div className="md-auth-desktop" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Link
                href="/login"
                style={{
                  color: 'var(--md-ink)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  padding: '6px 10px',
                }}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn-solid-crimson"
                style={{
                  padding: '7px 14px',
                  fontSize: '0.8rem',
                  borderRadius: '4px',
                  textDecoration: 'none',
                }}
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Cart Button */}
          <button
            className="md-cart"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart, ${totalItems} items`}
            style={{
              position: 'relative',
              width: '42px',
              height: '42px',
              display: 'grid',
              placeItems: 'center',
              borderRadius: '6px',
              background: totalItems > 0 ? 'rgba(184, 21, 34, 0.2)' : 'rgba(255,255,255,0.05)',
              border: totalItems > 0 ? '1px solid var(--crimson)' : '1px solid rgba(255,255,255,0.1)',
              color: '#ffffff',
              cursor: 'pointer',
            }}
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  minWidth: '18px',
                  height: '18px',
                  borderRadius: '9px',
                  backgroundColor: 'var(--crimson, #b81522)',
                  color: '#ffffff',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  display: 'grid',
                  placeItems: 'center',
                  padding: '0 4px',
                }}
              >
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md-menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`md-mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              tabIndex={open ? 0 : -1}
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile Auth Links */}
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {user ? (
              <>
                <Link
                  tabIndex={open ? 0 : -1}
                  href="/account"
                  onClick={() => setOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', color: 'var(--gold-light)' }}
                >
                  <User size={20} /> My Profile ({userProfile?.name?.split(' ')[0] || 'Customer'})
                </Link>
                <Link
                  tabIndex={open ? 0 : -1}
                  href="/orders"
                  onClick={() => setOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', color: '#cbd5e1' }}
                >
                  <ClipboardList size={20} /> Order History
                </Link>
                <button
                  type="button"
                  onClick={() => { signOut(); setOpen(false); }}
                  style={{ background: 'none', border: 'none', color: '#ef4444', textAlign: 'left', fontSize: '1rem', cursor: 'pointer', padding: '6px 0' }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <Link
                  tabIndex={open ? 0 : -1}
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="btn-outline-gold"
                  style={{ flex: 1, padding: '10px 16px', fontSize: '0.9rem' }}
                >
                  Login
                </Link>
                <Link
                  tabIndex={open ? 0 : -1}
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="btn-solid-crimson"
                  style={{ flex: 1, padding: '10px 16px', fontSize: '0.9rem' }}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </nav>

        <div className="md-mobile-meta">
          <span>{RESTAURANT_INFO.address}</span>
          <a href={`tel:${RESTAURANT_INFO.phoneClean}`}>{RESTAURANT_INFO.phone}</a>
        </div>
      </div>
    </header>
  );
};
