'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  MapPin,
  Phone,
  User,
  CreditCard,
  Banknote,
  Truck,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Send,
  ArrowLeft,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { saveOrder } from '@/lib/orderStore';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Order, OrderItem } from '@/lib/types';
import { RESTAURANT_INFO } from '@/data/menuData';
import { buildOrderPayload, buildWhatsAppOrderText } from '@/lib/cartLogic';

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery (COD)' | 'Online Transfer'>('Cash on Delivery (COD)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  // Delivery fee (standard flat rate for Orangi Town / Karachi delivery dispatch)
  const deliveryFee = subtotal > 1500 ? 0 : 100;
  const grandTotal = subtotal + deliveryFee;

  // Protect page: require login
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/checkout');
    }
  }, [user, loading, router]);

  // Pre-fill profile data
  useEffect(() => {
    if (userProfile) {
      if (userProfile.name) setCustomerName(userProfile.name);
      if (userProfile.phone) setCustomerPhone(userProfile.phone);
      if (userProfile.address) setDeliveryAddress(userProfile.address);
    }
  }, [userProfile]);

  if (loading || !user) {
    return (
      <div style={{ minHeight: '80vh', backgroundColor: '#070c1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--gold-light)', fontSize: '1.1rem' }}>Verifying authenticated customer session...</div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div
        style={{
          minHeight: '75vh',
          backgroundColor: '#070c1a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
        }}
      >
        <div className="cultural-border-box" style={{ padding: '40px', textAlign: 'center', maxWidth: '460px', borderRadius: '16px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🍽️</div>
          <h2 style={{ color: '#ffffff', fontSize: '1.5rem', fontWeight: 700, marginBottom: '10px' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '24px' }}>
            Please select your favorite BBQ, broast, or deals from our menu before proceeding to checkout.
          </p>
          <Link href="/menu" className="btn-solid-crimson" style={{ justifyContent: 'center', padding: '12px 24px' }}>
            Browse Full Menu
          </Link>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError(null);

    // Validate inputs
    if (!customerName.trim()) {
      setOrderError('Please enter your full name for order delivery.');
      return;
    }
    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 9) {
      setOrderError('Please enter a valid phone number for dispatch verification and rider contact.');
      return;
    }
    if (!deliveryAddress.trim() || deliveryAddress.trim().length < 8) {
      setOrderError('Please provide a complete delivery address (plot, street, sector, or landmark).');
      return;
    }

    setIsSubmitting(true);

    try {
      // Generate Human-Readable Unique Order ID
      const timestampPart = Date.now().toString().slice(-6);
      const randomPart = Math.floor(10 + Math.random() * 90);
      const uniqueOrderId = `BPC-${timestampPart}${randomPart}`;

      // Convert cart items to clean OrderItem schema with exact food photos
      const orderItems: OrderItem[] = cart.map((item) => ({
        id: item.id,
        menuItemId: item.menuItemId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        size: item.size,
        image: item.image,
      }));

      const newOrder: Order = {
        orderId: uniqueOrderId,
        userId: user.uid,
        customerName: customerName.trim(),
        customerEmail: user.email || '',
        customerPhone: customerPhone.trim(),
        deliveryAddress: deliveryAddress.trim(),
        customerNotes: customerNotes.trim(),
        items: orderItems,
        subtotal,
        deliveryFee,
        total: grandTotal,
        paymentMethod,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Best effort remote sync if configured, never block user
      try {
        const payload = buildOrderPayload(newOrder);
        const endpoint = process.env.NEXT_PUBLIC_ORDER_ENDPOINT;
        if (endpoint) {
          await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload),
          });
        }
      } catch {
        // Continue gracefully
      }

      // Save order locally in customer's order history store
      saveOrder(newOrder);

      // Generate exact structured WhatsApp message
      const whatsappText = buildWhatsAppOrderText(newOrder);
      const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(whatsappText)}`;

      // Celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }

      // Clear the cart
      clearCart();

      // Open WhatsApp immediately and redirect to confirmation
      window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
      router.push(`/order-confirmation?orderId=${uniqueOrderId}`);
    } catch (err: any) {
      console.error('Error placing order:', err);
      setOrderError(err.message || 'Unable to place order. Please try again or contact our hotline directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '85vh',
        backgroundColor: '#070c1a',
        padding: '50px 20px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient orbs */}
      <div
        className="ambient-orb orb-gold"
        style={{ width: '450px', height: '450px', top: '-80px', right: '-80px', zIndex: 0 }}
      />
      <div
        className="ambient-orb orb-crimson"
        style={{ width: '400px', height: '400px', bottom: '-60px', left: '-60px', zIndex: 0 }}
      />

      <div className="container-custom" style={{ position: 'relative', zIndex: 10, maxWidth: '1060px' }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div className="editorial-kicker">Review &amp; Dispatch</div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 2.6rem)', color: '#ffffff', fontWeight: 800, marginBottom: '6px' }}>
            Order Review &amp; Confirmation
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Please confirm your delivery address and instructions. Your order will be transmitted directly to our official WhatsApp kitchen dispatch.
          </p>
        </div>

        {orderError && (
          <div
            style={{
              backgroundColor: 'rgba(184, 21, 34, 0.15)',
              border: '1px solid rgba(184, 21, 34, 0.4)',
              borderRadius: '8px',
              padding: '14px 18px',
              marginBottom: '26px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#fca5a5',
              fontSize: '0.92rem',
            }}
          >
            <AlertCircle size={20} style={{ color: '#ef4444', flexShrink: 0 }} />
            <span>{orderError}</span>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '28px' }}>
          {/* Left Column: Delivery & Payment Details Form */}
          <div>
            <div
              className="cultural-border-box"
              style={{
                padding: 'clamp(20px, 4vw, 32px)',
                backgroundColor: 'rgba(11, 18, 42, 0.95)',
                borderRadius: '16px',
                marginBottom: '24px',
              }}
            >
              <h2
                style={{
                  color: '#ffffff',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <MapPin size={18} style={{ color: 'var(--gold)' }} />
                <span>1. Confirm Delivery Information</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Full Name */}
                <div>
                  <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Customer Full Name *
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: 'rgba(5, 9, 20, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      borderRadius: '8px',
                      padding: '0 14px',
                    }}
                  >
                    <User size={16} style={{ color: 'var(--text-muted)', marginRight: '10px' }} />
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Receiver's name"
                      required
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        padding: '11px 0',
                        color: '#ffffff',
                        fontSize: '0.92rem',
                      }}
                    />
                  </div>
                </div>

                {/* Contact Phone */}
                <div>
                  <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Contact Phone Number (For Rider Verification) *
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: 'rgba(5, 9, 20, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      borderRadius: '8px',
                      padding: '0 14px',
                    }}
                  >
                    <Phone size={16} style={{ color: 'var(--text-muted)', marginRight: '10px' }} />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="0314 5118338"
                      required
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        padding: '11px 0',
                        color: '#ffffff',
                        fontSize: '0.92rem',
                      }}
                    />
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Full Delivery Address (Street, Sector, Landmark) *
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      backgroundColor: 'rgba(5, 9, 20, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      borderRadius: '8px',
                      padding: '10px 14px',
                    }}
                  >
                    <MapPin size={16} style={{ color: 'var(--text-muted)', marginRight: '10px', marginTop: '3px' }} />
                    <textarea
                      rows={3}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Plot / House number, Street, Sector-14/A or nearby landmark, Orangi Town, Karachi"
                      required
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: '#ffffff',
                        fontSize: '0.92rem',
                        fontFamily: 'inherit',
                        resize: 'none',
                      }}
                    />
                  </div>
                </div>

                {/* Special Instructions */}
                <div>
                  <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Special Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="e.g. Extra green raita, less spicy, call before ringing bell"
                    style={{
                      width: '100%',
                      backgroundColor: 'rgba(5, 9, 20, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      borderRadius: '8px',
                      padding: '11px 14px',
                      color: '#ffffff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div
              className="cultural-border-box"
              style={{
                padding: '28px',
                backgroundColor: 'rgba(11, 18, 42, 0.95)',
                borderRadius: '16px',
              }}
            >
              <h2
                style={{
                  color: '#ffffff',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Banknote size={18} style={{ color: 'var(--gold)' }} />
                <span>2. Payment Option</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 16px',
                    borderRadius: '8px',
                    border:
                      paymentMethod === 'Cash on Delivery (COD)'
                        ? '1.5px solid var(--gold)'
                        : '1px solid rgba(255, 255, 255, 0.1)',
                    backgroundColor:
                      paymentMethod === 'Cash on Delivery (COD)'
                        ? 'rgba(212, 163, 89, 0.12)'
                        : 'rgba(5, 9, 20, 0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'Cash on Delivery (COD)'}
                    onChange={() => setPaymentMethod('Cash on Delivery (COD)')}
                    style={{ accentColor: 'var(--gold)' }}
                  />
                  <div>
                    <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.94rem' }}>
                      Cash on Delivery (COD)
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      Pay in cash when rider delivers hot food to your door in Karachi.
                    </div>
                  </div>
                </label>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 16px',
                    borderRadius: '8px',
                    border:
                      paymentMethod === 'Online Transfer'
                        ? '1.5px solid var(--gold)'
                        : '1px solid rgba(255, 255, 255, 0.1)',
                    backgroundColor:
                      paymentMethod === 'Online Transfer'
                        ? 'rgba(212, 163, 89, 0.12)'
                        : 'rgba(5, 9, 20, 0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'Online Transfer'}
                    onChange={() => setPaymentMethod('Online Transfer')}
                    style={{ accentColor: 'var(--gold)' }}
                  />
                  <div>
                    <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.94rem' }}>
                      Online Bank / Raast / JazzCash / Nayapay
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      Share payment confirmation screenshot with restaurant dispatch on WhatsApp.
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & WhatsApp Place Order Button */}
          <div>
            <div
              className="cultural-border-box"
              style={{
                padding: 'clamp(20px, 4vw, 32px)',
                backgroundColor: 'rgba(11, 18, 42, 0.95)',
                borderRadius: '16px',
                position: 'sticky',
                top: '90px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <h3 style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: 700 }}>Order Summary</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--gold-light)' }}>
                  {cart.length} {cart.length === 1 ? 'dish' : 'dishes'}
                </span>
              </div>

              {/* Items List with Food Photography */}
              <div
                style={{
                  maxHeight: '280px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  marginBottom: '20px',
                  paddingRight: '6px',
                }}
              >
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      backgroundColor: 'rgba(5, 9, 20, 0.6)',
                      padding: '10px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '48px',
                        height: '48px',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: '1px solid rgba(212, 163, 89, 0.2)',
                      }}
                    >
                      <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} sizes="48px" />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          color: '#ffffff',
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Qty: {item.quantity} × PKR {item.price.toLocaleString()}
                      </div>
                    </div>

                    <div style={{ color: 'var(--gold-light)', fontWeight: 700, fontSize: '0.92rem', fontFamily: 'var(--font-serif)' }}>
                      PKR {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Calculation Breakdown */}
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <span>Subtotal:</span>
                  <span style={{ color: '#ffffff', fontWeight: 600 }}>PKR {subtotal.toLocaleString()}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <span>Delivery Charges:</span>
                  <span style={{ color: deliveryFee === 0 ? 'var(--emerald)' : 'var(--gold-light)', fontWeight: 600 }}>
                    {deliveryFee === 0 ? 'FREE (Over PKR 1,500)' : `PKR ${deliveryFee}`}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#ffffff',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    paddingTop: '14px',
                    marginTop: '8px',
                  }}
                >
                  <span>Total Amount:</span>
                  <span style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-serif)' }}>
                    PKR {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Final Place Order Button */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="btn-solid-crimson"
                style={{
                  width: '100%',
                  padding: '15px',
                  fontSize: '1.02rem',
                  justifyContent: 'center',
                  marginTop: '22px',
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  borderRadius: '8px',
                }}
              >
                {isSubmitting ? (
                  <span>Opening WhatsApp...</span>
                ) : (
                  <>
                    <span>Place Order via WhatsApp</span>
                    <Send size={18} />
                  </>
                )}
              </button>

              <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Official WhatsApp: {RESTAURANT_INFO.phone}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
