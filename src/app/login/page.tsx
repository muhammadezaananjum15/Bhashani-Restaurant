'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  LogIn,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Phone,
  HelpCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

function LoginForm() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotInput, setForgotInput] = useState('');
  const [forgotNewPass, setForgotNewPass] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState<string | null>(null);
  const [forgotError, setForgotError] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const { signIn, resetPassword, error, clearError, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  React.useEffect(() => {
    if (user) {
      router.push(redirect);
    }
  }, [user, redirect, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    clearError();

    if (!identifier.trim() || !password) {
      setFormError('Please enter your email or phone number and your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signIn(identifier.trim(), password);
      router.push(redirect);
    } catch (err: any) {
      setFormError(err.message || 'Failed to sign in. Please verify your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError(null);
    setForgotSuccess(null);

    if (!forgotInput.trim()) {
      setForgotError('Please enter your registered email or phone number.');
      return;
    }

    if (forgotNewPass && forgotNewPass.length < 6) {
      setForgotError('New password must be at least 6 characters.');
      return;
    }

    setIsResetting(true);
    try {
      await resetPassword(forgotInput.trim(), forgotNewPass.trim() || 'bhashani123');
      setForgotSuccess(
        `Password updated successfully! You can now sign in using your updated password (${forgotNewPass.trim() || 'bhashani123'}).`
      );
    } catch (err: any) {
      setForgotError(err.message || 'Could not reset password. Please check your details or call our hotline.');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div
      className="auth-page auth-page--login"
      style={{
        minHeight: '85vh',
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
        className="ambient-orb orb-crimson"
        style={{ width: '450px', height: '450px', top: '-80px', left: '-80px', zIndex: 0 }}
      />
      <div
        className="ambient-orb orb-gold"
        style={{ width: '400px', height: '400px', bottom: '-60px', right: '-60px', zIndex: 0 }}
      />

      <div
        className="container-custom"
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '480px',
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
              <LogIn size={24} />
            </div>

            <div className="editorial-kicker">Welcome Back</div>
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
              Sign In to Bhashani
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              Sign in to proceed with your order, track your deliveries &amp; manage your profile.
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
                marginBottom: '20px',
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
          <form className="auth-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Identifier: Email or Phone Number */}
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
                Email or Phone Number *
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
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="name@example.com or 0314 5118338"
                  required
                  autoComplete="username"
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    padding: '12px 0',
                    color: '#ffffff',
                    fontSize: '0.92rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label
                  style={{
                    color: '#cbd5e1',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  Password *
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--gold-light)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Forgot Password?
                </button>
              </div>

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
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    padding: '12px 0',
                    color: '#ffffff',
                    fontSize: '0.92rem',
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
                marginTop: '8px',
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? (
                <span>Signing In...</span>
              ) : (
                <>
                  <span>Sign In &amp; Continue</span>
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
            Don&apos;t have an account yet?{' '}
            <Link
              href={`/register${redirect !== '/' ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}
              style={{
                color: 'var(--gold-light)',
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              Sign Up Here
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="auth-modal-backdrop"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1050,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            backgroundColor: 'rgba(3, 7, 18, 0.85)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <div
            className="auth-modal"
            style={{
              maxWidth: '440px',
              width: '100%',
              backgroundColor: '#0c142b',
              borderRadius: '16px',
              padding: '28px',
              position: 'relative',
              boxShadow: '0 20px 60px rgba(0,0,0,0.9)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: 700 }}>Reset Your Password</h3>
              <button
                type="button"
                onClick={() => {
                  setShowForgotModal(false);
                  setForgotSuccess(null);
                  setForgotError(null);
                }}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            {forgotSuccess ? (
              <div>
                <div
                  style={{
                    backgroundColor: 'rgba(37, 211, 102, 0.15)',
                    border: '1px solid rgba(37, 211, 102, 0.4)',
                    borderRadius: '8px',
                    padding: '12px 14px',
                    color: '#86efac',
                    fontSize: '0.88rem',
                    marginBottom: '18px',
                  }}
                >
                  {forgotSuccess}
                </div>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="btn-solid-crimson"
                  style={{ width: '100%', padding: '10px', justifyContent: 'center' }}
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <p style={{ color: '#cbd5e1', fontSize: '0.86rem', lineHeight: 1.5 }}>
                  Enter your registered email address or phone number, along with your desired new password.
                </p>

                {forgotError && (
                  <div
                    style={{
                      backgroundColor: 'rgba(184, 21, 34, 0.15)',
                      border: '1px solid rgba(184, 21, 34, 0.4)',
                      borderRadius: '6px',
                      padding: '8px 12px',
                      color: '#fca5a5',
                      fontSize: '0.82rem',
                    }}
                  >
                    {forgotError}
                  </div>
                )}

                <input
                  type="text"
                  value={forgotInput}
                  onChange={(e) => setForgotInput(e.target.value)}
                  placeholder="Registered Email or Phone"
                  required
                  style={{
                    backgroundColor: 'rgba(5, 9, 20, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '6px',
                    padding: '10px 14px',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    outline: 'none',
                  }}
                />

                <input
                  type="password"
                  value={forgotNewPass}
                  onChange={(e) => setForgotNewPass(e.target.value)}
                  placeholder="New Password (min 6 characters)"
                  required
                  style={{
                    backgroundColor: 'rgba(5, 9, 20, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '6px',
                    padding: '10px 14px',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    outline: 'none',
                  }}
                />

                <button
                  type="submit"
                  disabled={isResetting}
                  className="btn-solid-crimson"
                  style={{ width: '100%', padding: '11px', justifyContent: 'center', marginTop: '6px' }}
                >
                  {isResetting ? 'Updating...' : 'Reset & Save Password'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: '80vh', backgroundColor: '#070c1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ color: 'var(--gold-light)' }}>Loading sign in form...</div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
