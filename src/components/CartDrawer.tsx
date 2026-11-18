'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Send,
  ArrowRight,
  LogIn,
  UserPlus,
  AlertCircle,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { RESTAURANT_INFO } from '@/data/menuData';
import { buildWhatsAppOrderText } from '@/lib/cartLogic';
import { saveOrder } from '@/lib/orderStore';
import { Order, OrderItem } from '@/lib/types';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, clearCart, subtotal, totalItems } = useCart();
  const { user, userProfile } = useAuth();
  const router = useRouter();

  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');

  // Pre-fill profile info if customer is logged in
  useEffect(() => {
    if (userProfile) {
      if (userProfile.name) setCustomerName(userProfile.name);
      if (userProfile.phone) setCustomerPhone(userProfile.phone);
      if (userProfile.address) setDeliveryAddress(userProfile.address);
    }
  }, [userProfile]);

  if (!isCartOpen) return null;

  const handleProceedToCheckout = () => {
    if (!user) {
      setShowAuthPrompt(true);
      return;
    }
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const handleSendWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!user) {
      setShowAuthPrompt(true);
      return;
    }

    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // fallback
    }

    const timestampPart = Date.now().toString().slice(-6);
    const randomPart = Math.floor(10 + Math.random() * 90);
    const uniqueOrderId = `BPC-${timestampPart}${randomPart}`;

    const orderItems: OrderItem[] = cart.map((item) => ({
      id: item.id,
      menuItemId: item.menuItemId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      image: item.image,
    }));

    const deliveryFee = subtotal > 1500 ? 0 : 100;

    const newOrder: Order = {
      orderId: uniqueOrderId,
      userId: user.uid,
      customerName: (customerName || userProfile?.name || 'Valued Customer').trim(),
      customerEmail: user.email || '',
      customerPhone: (customerPhone || userProfile?.phone || '').trim(),
      deliveryAddress: (deliveryAddress || userProfile?.address || 'Orangi Town, Karachi').trim(),
      customerNotes: customerNotes.trim(),
      items: orderItems,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      paymentMethod: 'Cash on Delivery (COD)',
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveOrder(newOrder);

    const whatsappText = buildWhatsAppOrderText(newOrder);
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(whatsappText)}`;

    setIsCartOpen(false);
    window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
    router.push(`/order-confirmation?orderId=${uniqueOrderId}`);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(3, 7, 18, 0.78)',
          backdropFilter: 'blur(5px)',
        }}
      />

      {/* Drawer */}
      <div
        className="cultural-border-box cart-drawer-panel"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '450px',
          height: '100%',
          backgroundColor: '#070c1a',
          borderLeft: '1px solid rgba(212, 163, 89, 0.25)',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.85)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 10,
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          className="cultural-pattern-bg"
          style={{
            padding: '20px 22px',
            backgroundColor: '#0c142b',
            borderBottom: '1px solid rgba(212, 163, 89, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} style={{ color: 'var(--gold-light)' }} />
            <div>
              <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.2 }}>
                Your Food Cart
              </h3>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Trash2 size={13} /> Clear
              </button>
            )}

            <button
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '6px',
                width: '34px',
                height: '34px',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Item List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {cart.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: '#64748b',
                margin: 'auto 0',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '14px' }}>🍽️</div>
              <h4 style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>
                Your cart is empty
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                Explore our authentic BBQ, handi, karahi, and burgers to build your meal.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  router.push('/menu');
                }}
                className="btn-solid-crimson"
                style={{ padding: '10px 22px', fontSize: '0.88rem' }}
              >
                Browse Restaurant Menu
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: 'rgba(12, 20, 44, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    padding: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                >
                  {/* Food Thumbnail */}
                  <div
                    style={{
                      position: 'relative',
                      width: '60px',
                      height: '60px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      flexShrink: 0,
                      backgroundColor: '#050914',
                      border: '1px solid rgba(212, 163, 89, 0.2)',
                    }}
                  >
                    <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} sizes="60px" />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h5
                      style={{
                        color: '#ffffff',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginBottom: '3px',
                      }}
                    >
                      {item.name}
                    </h5>
                    <div style={{ fontSize: '0.84rem', color: 'var(--gold-light)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
                      PKR {item.price.toLocaleString()}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: 'rgba(0, 0, 0, 0.4)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '6px',
                      padding: '3px 6px',
                      gap: '8px',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#cbd5e1',
                        cursor: 'pointer',
                        padding: '2px',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ffffff', minWidth: '16px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#cbd5e1',
                        cursor: 'pointer',
                        padding: '2px',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'rgba(255, 255, 255, 0.4)',
                      cursor: 'pointer',
                      padding: '6px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    title="Remove item"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer & Actions */}
        {cart.length > 0 && (
          <div
            style={{
              padding: '18px 20px',
              backgroundColor: '#0c142b',
              borderTop: '1px solid rgba(212, 163, 89, 0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.88rem' }}>
              <span style={{ color: '#94a3b8' }}>Subtotal:</span>
              <span style={{ color: '#ffffff', fontWeight: 600 }}>PKR {subtotal.toLocaleString()}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.82rem' }}>
              <span style={{ color: '#94a3b8' }}>Delivery Charges:</span>
              <span style={{ color: subtotal > 1500 ? 'var(--emerald)' : 'var(--gold-light)', fontWeight: 600 }}>
                {subtotal > 1500 ? 'FREE' : 'PKR 100 / According to Area'}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '10px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '16px',
              }}
            >
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.05rem' }}>Estimated Total:</span>
              <span style={{ color: 'var(--gold-light)', fontWeight: 800, fontSize: '1.25rem', fontFamily: 'var(--font-serif)' }}>
                PKR {(subtotal + (subtotal > 1500 ? 0 : 100)).toLocaleString()}
              </span>
            </div>

            {/* Auth Required Modal inside Drawer if not signed in */}
            {showAuthPrompt && (
              <div
                style={{
                  backgroundColor: 'rgba(16, 26, 56, 0.98)',
                  border: '1.5px solid rgba(212, 163, 89, 0.45)',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '16px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                  animation: 'fadeIn 0.2s ease-out',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-light)', fontWeight: 700, fontSize: '0.94rem', marginBottom: '6px' }}>
                  <AlertCircle size={18} style={{ color: 'var(--gold)' }} />
                  <span>Customer Sign In Required</span>
                </div>
                <p style={{ color: '#cbd5e1', fontSize: '0.84rem', lineHeight: 1.5, marginBottom: '14px' }}>
                  Please sign in or create an account to place your order. Your selected food items are preserved!
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      router.push('/login?redirect=/checkout');
                    }}
                    className="btn-solid-crimson"
                    style={{ flex: 1, padding: '10px', fontSize: '0.84rem', justifyContent: 'center' }}
                  >
                    <LogIn size={15} />
                    <span>Sign In</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      router.push('/register?redirect=/checkout');
                    }}
                    className="btn-outline-gold"
                    style={{ flex: 1, padding: '10px', fontSize: '0.84rem', justifyContent: 'center' }}
                  >
                    <UserPlus size={15} />
                    <span>Sign Up</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAuthPrompt(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    width: '100%',
                    textAlign: 'center',
                    marginTop: '10px',
                  }}
                >
                  Continue browsing menu
                </button>
              </div>
            )}

            {/* Primary Action: Proceed to Checkout */}
            <button
              type="button"
              onClick={handleProceedToCheckout}
              className="btn-solid-crimson"
              style={{
                width: '100%',
                padding: '14px',
                justifyContent: 'center',
                fontSize: '0.96rem',
                marginBottom: '10px',
                borderRadius: '8px',
              }}
            >
              <span>Review Order &amp; Confirm Address</span>
              <ArrowRight size={17} />
            </button>

            {/* Secondary Action: Direct WhatsApp Order */}
            <button
              type="button"
              onClick={handleSendWhatsAppOrder}
              className="btn-whatsapp-subtle"
              style={{
                width: '100%',
                padding: '11px',
                justifyContent: 'center',
                fontSize: '0.86rem',
                borderRadius: '8px',
              }}
            >
              <Send size={15} />
              <span>Direct WhatsApp Order</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
