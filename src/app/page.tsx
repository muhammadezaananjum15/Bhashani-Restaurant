'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Flame, MapPin, MoveUpRight } from 'lucide-react';
import { MENU_ITEMS, RESTAURANT_INFO } from '@/data/menuData';
import { GALLERY_IMAGES, KITCHEN_STORIES, TESTIMONIALS } from '@/data/landingData';

const FOOD_RAIL_IMAGES = [...new Map(
  MENU_ITEMS
    .filter((item) => item.image.startsWith('/images/items/'))
    .map((item) => [item.image, { src: item.image, alt: item.name }]),
).values()].slice(0, 16);

function ImageRail() {
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const paused = useRef(false);
  const hovering = useRef(false);
  const startX = useRef(0);
  const lastX = useRef(0);
  const lastMoveAt = useRef(0);
  const momentum = useRef(0);
  const startScroll = useRef(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let last = 0;
    const animate = (now: number) => {
      const node = track.current;
      if (node && !dragging.current) {
        if (Math.abs(momentum.current) > .15) {
          node.scrollLeft += momentum.current;
          momentum.current *= .94;
        } else if (!paused.current) {
          if (last) node.scrollLeft += Math.min(50, now - last) * .055;
        }
        const half = node.scrollWidth / 2;
        if (half > 0 && node.scrollLeft >= half) node.scrollLeft -= half;
        if (node.scrollLeft < 0 && half > 0) node.scrollLeft += half;
      }
      last = now;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <section className="md-rail-section" aria-label="A look inside the Bhashani kitchen">
      <div className="md-rail-head"><span>From our menu · made fresh in Karachi</span><span><ArrowDown size={15} /> Drag to explore</span></div>
      <div className="md-rail-window" onMouseEnter={() => { hovering.current=true; paused.current=true; document.body.classList.add('cursor-hover'); }} onMouseLeave={() => { hovering.current=false; paused.current=false; document.body.classList.remove('cursor-hover'); }}>
        <div className="md-photo-rail" ref={track} onPointerDown={(event) => { if (!track.current || event.button > 0) return; dragging.current = true; momentum.current = 0; paused.current=true; startX.current = event.clientX; lastX.current = event.clientX; lastMoveAt.current = performance.now(); startScroll.current = track.current.scrollLeft; track.current.classList.add('is-dragging'); track.current.setPointerCapture(event.pointerId); }} onPointerMove={(event) => { if (dragging.current && track.current) { const now = performance.now(); const delta = event.clientX - lastX.current; track.current.scrollLeft = startScroll.current - (event.clientX - startX.current); momentum.current = Math.max(-22, Math.min(22, -delta * Math.min(1, 16 / Math.max(1, now - lastMoveAt.current)))); lastX.current = event.clientX; lastMoveAt.current = now; } }} onPointerUp={(event) => { dragging.current = false; paused.current=hovering.current; track.current?.classList.remove('is-dragging'); if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); }} onPointerCancel={() => { dragging.current = false; paused.current=hovering.current; track.current?.classList.remove('is-dragging'); momentum.current = 0; }}>
          {[...FOOD_RAIL_IMAGES, ...FOOD_RAIL_IMAGES].map(({src, alt}, index) => <figure className="md-rail-card" key={`${src}-${index}`}><Image src={src} alt={alt} fill sizes="(max-width:680px) 75vw, 34vw" loading={index < 5 ? 'eager' : 'lazy'} draggable={false} /><figcaption>{String((index % FOOD_RAIL_IMAGES.length) + 1).padStart(2, '0')} <span>{alt}</span></figcaption></figure>)}
        </div>
        <span className="md-drag-hint" aria-hidden="true">Drag</span>
      </div>
    </section>
  );
}

function FoodCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    let cleanup = () => {};
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
      const gsap = g.default;
      gsap.registerPlugin(s.ScrollTrigger);
      const ctx = gsap.context(() => {
        const cursorEl = cursor.current;
        if (!cursorEl) return;
        const move = (e: PointerEvent) => gsap.to(cursorEl, { x: e.clientX, y: e.clientY, duration: .22, ease: 'power3.out', overwrite: true });
        const enter = (e: Event) => { if ((e.target as HTMLElement).closest('a,button,.md-rail-window')) document.body.classList.add('cursor-hover'); };
        const leave = (e: Event) => { if ((e.target as HTMLElement).closest('a,button,.md-rail-window')) document.body.classList.remove('cursor-hover'); };
        window.addEventListener('pointermove', move);
        document.addEventListener('pointerover', enter);
        document.addEventListener('pointerout', leave);
        cleanup = () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerover', enter); document.removeEventListener('pointerout', leave); };
      }, cursor);
      cleanup = (() => { const old=cleanup; return () => { old(); ctx.revert(); }; })();
    });
    return () => cleanup();
  }, []);
  return <div className="md-custom-cursor" ref={cursor} aria-hidden="true" />;
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const services = useRef<HTMLDivElement>(null);
  const [serviceIndex, setServiceIndex] = useState(0);
  const housePromise = TESTIMONIALS[0];
  const featured = useMemo(() => {
    const wanted = ['bbq-beef-bihari-boti', 'bbq-malai-tikka', 'ff-zinger-burger'];
    return wanted.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter((item) => item !== undefined);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let revert = () => {};
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
      if (cancelled) return;
      const gsap = g.default;
      gsap.registerPlugin(s.ScrollTrigger);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ctx = gsap.context(() => {
        gsap.from('.md-hero-line > span', { yPercent: 110, rotateX: -12, duration: .95, stagger: .13, ease: 'power4.out', delay: .12 });
        gsap.from('.md-hero-copy > *:not(h1)', { autoAlpha: 0, y: 20, duration: .75, stagger: .08, delay: .38, ease: 'power3.out' });
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((node) => gsap.from(node, { autoAlpha: 0, y: 42, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 87%', once: true } }));
        gsap.utils.toArray<HTMLElement>('.md-dish-card').forEach((node, i) => gsap.from(node, { autoAlpha: 0, y: 54, rotateY: i === 1 ? 2 : -2, duration: .9, delay: i * .12, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 90%', once: true } }));
        gsap.from('.md-hero-gallery .md-rail-card', { autoAlpha: 0, y: 46, rotateY: 3, duration: .85, stagger: .055, ease: 'power3.out', scrollTrigger: { trigger: '.md-hero-gallery', start: 'top 90%', once: true } });
        gsap.utils.toArray<HTMLElement>('.md-gallery-item').forEach((frame, i) => gsap.fromTo(frame, { y: i % 2 ? 30 : -22, rotateZ: i % 2 ? 1 : -1 }, { y: 0, rotateZ: 0, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .8 } }));
        gsap.to('.md-hero-gallery .md-rail-card:nth-child(odd)', { y: -18, ease: 'none', scrollTrigger: { trigger: '.md-hero-gallery', start: 'top bottom', end: 'bottom top', scrub: .8 } });
        const fine = window.matchMedia('(pointer:fine)').matches;
        if (fine && navigator.hardwareConcurrency > 4) {
          gsap.utils.toArray<HTMLElement>('.md-rail-card').forEach((card) => {
            const move = (event: PointerEvent) => { const rect = card.getBoundingClientRect(); gsap.to(card, { rotateY: ((event.clientX - rect.left) / rect.width - .5) * 3, rotateX: -((event.clientY - rect.top) / rect.height - .5) * 3, transformPerspective: 900, duration: .3, overwrite: true }); };
            const reset = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: .5, ease: 'power3.out', overwrite: true });
            card.addEventListener('pointermove', move); card.addEventListener('pointerleave', reset);
          });
          gsap.utils.toArray<HTMLElement>('.md-magnetic').forEach((button) => {
            const move = (e: PointerEvent) => { const r=button.getBoundingClientRect(); gsap.to(button,{x:(e.clientX-r.left-r.width/2)*.1,y:(e.clientY-r.top-r.height/2)*.12,duration:.3,overwrite:true}); };
            const reset=()=>gsap.to(button,{x:0,y:0,duration:.5,ease:'power3.out',overwrite:true});
            button.addEventListener('pointermove',move); button.addEventListener('pointerleave',reset);
          });
        }
      }, root);
      revert = () => ctx.revert();
    });
    return () => { cancelled=true; revert(); };
  }, []);

  useEffect(() => {
    const items = services.current?.querySelectorAll<HTMLElement>('[data-service-index]');
    if (!items?.length) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setServiceIndex(Number((entry.target as HTMLElement).dataset.serviceIndex));
    }), { rootMargin: '-35% 0px -45% 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="md-site" ref={root}>
      <FoodCursor />
      <section className="md-hero" id="home">
        <div className="md-hero-wrap">
          <div className="md-hero-copy">
            <p className="md-status"><i /> Now taking reservations <span>·</span> Orangi Town, Karachi</p>
            <p className="md-hero-overline">Bhashani Restaurant · Karachi, Pakistan</p>
            <h1><span className="md-hero-line"><span>Karachi, served</span></span><span className="md-hero-line md-hero-accent"><span>with fire.</span></span></h1>
            <p className="md-hero-description">From the glow of charcoal to the warmth of the table. Bhashani brings the flavours of Karachi together, fresh every evening.</p>
            <div className="md-hero-actions"><Link href="/contact#contact" className="md-button md-button-dark md-magnetic">Reserve a table <ArrowUpRight size={17} /></Link><Link href="/menu" className="md-text-link">Explore the menu <ArrowRight size={15} /></Link></div>
            <div className="md-hero-meta"><span><MapPin size={15} /> Orangi Town · Karachi</span><span><Flame size={15} /> Daily, 4 PM — 3 AM</span></div>
          </div>
        </div>
        <div className="md-hero-gallery" id="discover"><ImageRail /></div>
      </section>

      <section className="md-about md-section" id="about">
        <div className="md-section-heading" data-reveal><span className="md-kicker">01 — Our story</span><h2>A place for good food.<br/><em>And better company.</em></h2></div>
        <div className="md-about-content">
          <div className="md-about-photo" data-reveal><Image src="/images/banners/About-1.webp" alt="The welcoming atmosphere of Bhashani Restaurant" fill sizes="(max-width:760px) 90vw, 48vw"/><span className="md-photo-note">Made with care in Karachi</span></div>
          <div className="md-about-copy" data-reveal><p>At Bhashani, food begins with patience: fresh ingredients, spices that carry the character of Karachi, and the unmistakable warmth of a live charcoal fire.</p><p>We cook for families, friends, late-night cravings, and everyone who finds their way to our table in Orangi Town.</p><div className="md-people"><div className="md-person"><span className="md-person-image"><Image src="/images/banners/Picture-4.webp" alt="Bhashani's kitchen team at work" fill sizes="68px"/></span><span><b>The Bhashani team</b><small>Our kitchen, our neighborhood</small></span></div><div className="md-person"><span className="md-person-image"><Image src="/images/banners/Picture-5.webp" alt="A freshly prepared dish from the Bhashani kitchen" fill sizes="68px"/></span><span><b>Made every evening</b><small>Fresh from the grill</small></span></div></div><h3>Every dish matters.</h3></div>
        </div>
      </section>

      <section className="md-featured md-section" id="menu">
        <div className="md-heading-row" data-reveal><div><span className="md-kicker">02 — The signatures</span><h2>Worth gathering<br/><em>around.</em></h2></div><Link href="/menu" className="md-text-link">See the full menu <ArrowUpRight size={16}/></Link></div>
        <div className="md-dish-grid">{featured.map((dish, i) => <article className={`md-dish-card md-dish-card-${i+1}`} key={dish.id}><Link href="/menu" className="md-dish-image" aria-label={`Explore ${dish.name}`}><Image src={dish.image} alt={dish.name} fill sizes="(max-width:760px) 90vw, 35vw"/><span className="md-dish-index">0{i+1} / SIGNATURE</span><span className="md-dish-arrow"><ArrowUpRight size={20}/></span></Link><div className="md-dish-caption"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><b>Rs. {dish.price}</b></div></article>)}</div>
      </section>

      <section className="md-testimonial" data-reveal><div className="md-testimonial-mark">“</div><span className="md-kicker">A promise from our kitchen</span><blockquote>{housePromise.quote.split('. ')[0]}.<br/><em>{housePromise.quote.split('. ')[1]}</em></blockquote><div className="md-testimonial-by"><span className="md-mini-logo"><Image src={housePromise.image} alt="" fill sizes="46px"/></span><span><b>{housePromise.attribution}</b><small>{housePromise.note}</small></span></div></section>

      <section className="md-gallery md-section" id="gallery"><div className="md-heading-row" data-reveal><div><span className="md-kicker">03 — A seat at our table</span><h2>Good things are<br/><em>always in view.</em></h2></div><Link href="/contact" className="md-text-link">Plan your visit <ArrowUpRight size={16}/></Link></div><div className="md-gallery-grid">{GALLERY_IMAGES.slice(5,11).map(({src,alt},i)=><figure className={`md-gallery-item md-gallery-item-${i+1}`} key={src} data-reveal><Image src={src} alt={alt} fill sizes="(max-width:760px) 46vw, 28vw"/><figcaption>0{i+1} <span>{alt}</span></figcaption></figure>)}</div></section>

      <section className="md-services md-section" ref={services} id="services"><div className="md-heading-row" data-reveal><div><span className="md-kicker">04 — From our kitchen</span><h2>Made fresh.<br/><em>Served with heart.</em></h2></div><p>From charcoal favourites to late-night comfort, find the flavour that brings you back.</p></div><div className="md-services-layout"><div className="md-service-list">{KITCHEN_STORIES.map((item,i)=><article className={`md-service ${serviceIndex===i?'active':''}`} data-service-index={i} key={item.title}><span className="md-service-num">0{i+1}</span><div><h3>{item.title}</h3><p>{item.copy}</p><ul>{item.points.map((point)=><li key={point}><span>↗</span>{point}</li>)}</ul></div></article>)}</div><div className="md-services-sticky"><div className="md-service-image" key={serviceIndex}><Image src={KITCHEN_STORIES[serviceIndex].image} alt={`Bhashani ${KITCHEN_STORIES[serviceIndex].title.toLowerCase()} selection`} fill sizes="(max-width:760px) 90vw, 42vw"/><span className="md-service-image-label">From our kitchen <b>{KITCHEN_STORIES[serviceIndex].title}</b></span></div><Link href="/menu" className="md-service-menu-link">Explore every dish <ArrowRight size={16}/></Link></div></div></section>

      <section className="md-partners" aria-label="What makes Bhashani special"><p className="md-kicker">The ingredients of a good evening</p><div className="md-partner-track"><div className="md-partner-group">{['Live charcoal','Fresh halal cuts','Karachi spice','Made to order','Open till 3 AM','Come hungry'].map((label)=><span key={label}>{label}<i>✳</i></span>)}</div><div className="md-partner-group" aria-hidden="true">{['Live charcoal','Fresh halal cuts','Karachi spice','Made to order','Open till 3 AM','Come hungry'].map((label)=><span key={label}>{label}<i>✳</i></span>)}</div></div></section>

      <section className="md-final-cta" data-reveal><div className="md-final-art"><Image src="/images/items/chicken-handi.jpg" alt="A warm chicken handi ready to share at the table" fill sizes="(max-width:760px) 100vw, 42vw"/></div><div className="md-final-copy"><span className="md-kicker">05 — Your table is waiting</span><h2>Ready to dine<br/>with <em>us?</em></h2><p>Walk-ins are always welcome. For a special evening, let us save you a seat.</p><Link href="/contact#contact" className="md-button md-button-light md-magnetic">Book a table <ArrowUpRight size={17}/></Link><small>Walk-ins welcome · Reservations recommended</small></div></section>

      <footer className="md-footer" id="contact"><div className="md-footer-top"><div><Link href="/" className="md-brand md-brand-footer"><span className="md-brand-mark"><Image src="/images/logo.png" alt="" fill sizes="44px"/></span><span className="md-brand-copy"><b>Bhashani</b><small>Restaurant · Karachi</small></span></Link><p>Charcoal fire. Karachi soul.<br/>A good table, shared.</p></div><div className="md-footer-info"><div><b>Find us</b><span>{RESTAURANT_INFO.address}</span><a href={`https://maps.google.com/?q=${encodeURIComponent(RESTAURANT_INFO.address)}`} target="_blank" rel="noreferrer">Get directions <MoveUpRight size={14}/></a></div><div><b>Opening hours</b><span>{RESTAURANT_INFO.hours}</span><span>Every day, 4:00 PM — 3:00 AM</span></div><div><b>Say hello</b><a href={`tel:${RESTAURANT_INFO.phoneClean}`}>{RESTAURANT_INFO.phone}</a><a href={`https://wa.me/${RESTAURANT_INFO.phoneClean}`} target="_blank" rel="noreferrer">WhatsApp <MoveUpRight size={14}/></a></div></div></div><div className="md-footer-bottom"><span>© {new Date().getFullYear()} Bhashani Restaurant</span><span>Orangi Town, Karachi · Pakistan</span><Link href="/menu">Explore the menu <ArrowRight size={14}/></Link></div></footer>
    </div>
  );
}
