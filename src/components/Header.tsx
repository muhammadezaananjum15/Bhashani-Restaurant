'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { RESTAURANT_INFO } from '@/data/menuData';

const links = [
  { label: 'Home', href: '/' }, { label: 'About', href: '/about' },
  { label: 'Menu', href: '/menu' }, { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/contact' },
];

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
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
          <span className="md-brand-mark"><Image src="/images/logo.png" alt="" fill sizes="44px" priority /></span>
          <span className="md-brand-copy"><b>Bhashani</b><small>Restaurant · Karachi</small></span>
        </Link>
        <nav className="md-nav-links" aria-label="Main navigation">
          {links.map((link, index) => (
            <Link key={link.label} href={link.href} className={pathname === link.href ? 'active' : ''}>
              <sup>0{index + 1}</sup>{link.label}
            </Link>
          ))}
        </nav>
        <div className="md-nav-actions">
          <Link href="/contact#contact" className="md-reserve">Reserve a Table <ArrowUpRight size={15} /></Link>
          <button className="md-cart" onClick={() => setIsCartOpen(true)} aria-label={`Open cart, ${totalItems} items`}>
            <ShoppingBag size={18} />{totalItems > 0 && <span>{totalItems}</span>}
          </button>
          <button className="md-menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className={`md-mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => <Link tabIndex={open ? 0 : -1} key={link.label} href={link.href} onClick={() => setOpen(false)}><sup>0{index + 1}</sup>{link.label}</Link>)}
        </nav>
        <div className="md-mobile-meta"><span>{RESTAURANT_INFO.address}</span><a href={`tel:${RESTAURANT_INFO.phoneClean}`}>{RESTAURANT_INFO.phone}</a></div>
      </div>
    </header>
  );
};
