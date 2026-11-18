'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  UserPlus,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { signUp, error, clearError, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  React.useEffect(() => {
    if (user && !isSubmitting) {
      router.push(redirect);
    }
  }, [user, isSubmitting, redirect, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    clearError();

    // Field Validations
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      setFormError('Please enter a valid phone number for order updates & delivery dispatch.');
      return;
    }

    if (!address.trim() || address.trim().length < 8) {
      setFormError('Please provide your complete delivery address (street, sector, or landmark).');
      return;
    }

    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match. Please verify your password entry.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signUp(name, email, phone, password, address);
      router.push(redirect);
    } catch (err: any) {
      setFormError(err.message || 'Failed to create your account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="auth-page auth-page--register"
      style={{
        minHeight: '88vh',
        backgroundColor: '#070c1a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow orbs */}
      <div
        className="ambient-orb orb-gold"
        style={{ width: '450px', height: '450px', top: '-80px', right: '-80px', zIndex: 0 }}
      />
      <div
        className="ambient-orb orb-crimson"
        style={{ width: '400px', height: '400px', bottom: '-60px', left: '-60px', zIndex: 0 }}
      />

      <div
        className="container-custom"
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '540px',
          width: '100%',
        }}
      >
        <div
          className="auth-card"
          style={{
            padding: '40px 32px',
            borderRadius: '16px',
            backgroundColor: 'rgba(11, 18, 42, 0.95)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.8), 0 0 30px rgba(212, 163, 89, 0.1)',
          }}
        >
          {/* Header */}
          <div className="auth-card-heading" style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div className="auth-mark"
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(184,21,34,0.25), rgba(212,163,89,0.25))',
                border: '1.5px solid var(--gold-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                color: 'var(--gold-light)',
              }}
            >
              <UserPlus size={24} />
            </div>

            <div className="editorial-kicker">New Customer</div>
            <h1
              className="font-serif"
              style={{
                color: '#ffffff',
                fontSize: '2rem',
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: '8px',
              }}
            >
              Create Your Account
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              Register once to order fast, save your delivery address &amp; track orders.
            </p>

            {redirect.includes('checkout') && (
              <div
                style={{
                  marginTop: '14px',
                  backgroundColor: 'rgba(212, 163, 89, 0.1)',
                  border: '1px solid rgba(212, 163, 89, 0.3)',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  color: 'var(--gold-light)',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  justifyContent: 'center',
                }}
              >
                <CheckCircle2 size={16} />
                <span>Your cart items are saved and ready for checkout!</span>
              </div>
            )}
          </div>

          {/* Alert Message */}
          {(formError || error) && (
            <div
              style={{
                backgroundColor: 'rgba(184, 21, 34, 0.15)',
                border: '1px solid rgba(184, 21, 34, 0.4)',
                borderRadius: '8px',
                padding: '12px 14px',
                marginBottom: '22px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                color: '#fca5a5',
                fontSize: '0.86rem',
              }}
            >
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px', color: '#ef4444' }} />
              <div>{formError || error}</div>
            </div>
          )}

          {/* Form */}
          <form className="auth-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Full Name */}
            <div>
              <label
                style={{
                  display: 'block',
                  color: '#cbd5e1',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Full Name *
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
                <User size={16} style={{ color: 'var(--text-muted)', marginRight: '10px', flexShrink: 0 }} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tariq Mehmood"
                  required
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    padding: '11px 0',
                    color: '#ffffff',
                    fontSize: '0.9rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>

            {/* Email Address & Phone Number (2 Columns on tablet+) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
              <div>
                <label
                  style={{
                    display: 'block',
                    color: '#cbd5e1',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    marginBottom: '6px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  Email Address *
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
                  <Mail size={16} style={{ color: 'var(--text-muted)', marginRight: '10px', flexShrink: 0 }} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      padding: '11px 0',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    color: '#cbd5e1',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    marginBottom: '6px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  Phone Number *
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
                  <Phone size={16} style={{ color: 'var(--text-muted)', marginRight: '10px', flexShrink: 0 }} />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0314 5118338"
                    required
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      padding: '11px 0',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <label
                style={{
                  display: 'block',
                  color: '#cbd5e1',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Delivery Address *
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
                <MapPin size={16} style={{ color: 'var(--text-muted)', marginRight: '10px', marginTop: '2px', flexShrink: 0 }} />
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Plot No, Street, Sector, Orangi Town / Karachi"
                  required
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    fontFamily: 'inherit',
                    resize: 'none',
                  }}
                />
              </div>
            </div>

            {/* Password and Confirm Password */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
              <div>
                <label
                  style={{
                    display: 'block',
                    color: '#cbd5e1',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    marginBottom: '6px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  Password *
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
                  <Lock size={16} style={{ color: 'var(--text-muted)', marginRight: '10px', flexShrink: 0 }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    required
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      padding: '11px 0',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      fontFamily: 'inherit',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    color: '#cbd5e1',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    marginBottom: '6px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  Confirm Password *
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
                  <Lock size={16} style={{ color: 'var(--text-muted)', marginRight: '10px', flexShrink: 0 }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    required
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      padding: '11px 0',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-solid-crimson"
              style={{
                width: '100%',
                padding: '13px',
                fontSize: '0.94rem',
                justifyContent: 'center',
                marginTop: '10px',
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account &amp; Continue</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          {/* Footer note */}
          <div className="auth-footer"
            style={{
              textAlign: 'center',
              marginTop: '24px',
              paddingTop: '18px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
            }}
          >
            Already have an account?{' '}
            <Link
              href={`/login${redirect !== '/' ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}
              style={{
                color: 'var(--gold-light)',
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              Sign In Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: '80vh', backgroundColor: '#070c1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ color: 'var(--gold-light)' }}>Loading registration form...</div>
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
