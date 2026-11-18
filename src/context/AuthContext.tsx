'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '@/lib/types';

export interface SimpleUser {
  uid: string;
  email: string;
  displayName?: string;
}

interface StoredAccount extends UserProfile {
  password?: string;
}

interface AuthContextType {
  user: SimpleUser | null;
  userProfile: UserProfile | null;
  role: UserRole | 'guest';
  isAdmin: boolean;
  loading: boolean;
  isFirebaseConfigured: boolean;
  signUp: (name: string, email: string, phone: string, password: string, address?: string) => Promise<void>;
  signIn: (identifier: string, password: string) => Promise<void>;
  resetPassword: (identifier: string, newPassword?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  requestPhoneOtp: (phone: string) => Promise<string>;
  verifyPhoneOtp: (phone: string, otp: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'bhashani_users';
const CURRENT_USER_STORAGE_KEY = 'bhashani_current_user';

// Pre-seeded Admin Account
const DEFAULT_ADMIN: StoredAccount = {
  uid: 'admin-bhashani-001',
  name: 'Bhashani Administrator',
  email: 'admin@bhashani.com',
  phone: '03145118338',
  address: 'Plot No. 32, Akbar Shaheed Chowk, Sector-14/A, Orangi Town, Karachi',
  role: 'admin',
  password: 'admin',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const getStoredUsers = (): StoredAccount[] => {
  if (typeof window === 'undefined') return [DEFAULT_ADMIN];
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([DEFAULT_ADMIN]));
      return [DEFAULT_ADMIN];
    }
    const parsed = JSON.parse(raw) as StoredAccount[];
    if (!parsed.some((u) => u.email === DEFAULT_ADMIN.email)) {
      parsed.push(DEFAULT_ADMIN);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return [DEFAULT_ADMIN];
  }
};

export const formatAuthError = (err: any): string => {
  if (!err) return 'An unexpected error occurred.';
  return err.message || 'Authentication error. Please check your details.';
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<SimpleUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  // Restore current user session from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
      if (stored) {
        const parsedProfile = JSON.parse(stored) as UserProfile;
        setUserProfile(parsedProfile);
        setUser({
          uid: parsedProfile.uid,
          email: parsedProfile.email,
          displayName: parsedProfile.name,
        });
      }
    } catch (err) {
      console.error('Failed to restore user session', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const signUp = async (name: string, email: string, phone: string, password: string, address?: string): Promise<void> => {
    clearError();
    const cleanEmail = email.trim().toLowerCase();
    const users = getStoredUsers();

    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      const msg = 'An account with this email already exists. Please sign in instead.';
      setError(msg);
      throw new Error(msg);
    }

    const isTargetAdmin = cleanEmail === 'admin@bhashani.com' || cleanEmail.startsWith('admin@');
    const newUid = `user-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const newAccount: StoredAccount = {
      uid: newUid,
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      address: address ? address.trim() : '',
      role: isTargetAdmin ? 'admin' : 'customer',
      password,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    users.push(newAccount);
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      const { password: _, ...publicProfile } = newAccount;
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(publicProfile));
      setUserProfile(publicProfile);
      setUser({
        uid: publicProfile.uid,
        email: publicProfile.email,
        displayName: publicProfile.name,
      });
    } catch (err: any) {
      setError('Failed to create local account. Please check browser storage permissions.');
      throw err;
    }
  };

  const signIn = async (identifier: string, password: string): Promise<void> => {
    clearError();
    const cleanId = identifier.trim().toLowerCase();
    const cleanPhoneDigits = identifier.replace(/\D/g, '');
    const users = getStoredUsers();

    const account = users.find((u) => {
      const emailMatches = u.email && u.email.toLowerCase() === cleanId;
      const phoneDigits = u.phone ? u.phone.replace(/\D/g, '') : '';
      const phoneMatches = cleanPhoneDigits.length >= 7 && (phoneDigits === cleanPhoneDigits || phoneDigits.endsWith(cleanPhoneDigits) || cleanPhoneDigits.endsWith(phoneDigits));
      return emailMatches || phoneMatches;
    });

    if (!account) {
      const msg = 'No account found with this email or phone number. Please register first.';
      setError(msg);
      throw new Error(msg);
    }

    if (account.password && account.password !== password) {
      const msg = 'Incorrect password. Please try again.';
      setError(msg);
      throw new Error(msg);
    }

    const { password: _, ...publicProfile } = account;
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(publicProfile));
    setUserProfile(publicProfile);
    setUser({
      uid: publicProfile.uid,
      email: publicProfile.email,
      displayName: publicProfile.name,
    });
  };

  const resetPassword = async (identifier: string, newPassword?: string): Promise<void> => {
    clearError();
    const cleanId = identifier.trim().toLowerCase();
    const cleanPhoneDigits = identifier.replace(/\D/g, '');
    const users = getStoredUsers();

    const idx = users.findIndex((u) => {
      const emailMatches = u.email && u.email.toLowerCase() === cleanId;
      const phoneDigits = u.phone ? u.phone.replace(/\D/g, '') : '';
      const phoneMatches = cleanPhoneDigits.length >= 7 && (phoneDigits === cleanPhoneDigits || phoneDigits.endsWith(cleanPhoneDigits) || cleanPhoneDigits.endsWith(phoneDigits));
      return emailMatches || phoneMatches;
    });

    if (idx < 0) {
      const msg = 'No registered account found with that email or phone number.';
      setError(msg);
      throw new Error(msg);
    }

    const nextPassword = newPassword && newPassword.length >= 6 ? newPassword : 'password123';
    users[idx] = {
      ...users[idx],
      password: nextPassword,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  };

  const signInWithGoogle = async (): Promise<void> => {
    const email = 'google.demo@bhashani.local';
    const users = getStoredUsers();
    let account = users.find((entry) => entry.email === email);
    if (!account) {
      account = { uid: `google-demo-${Date.now()}`, name: 'Google Demo Guest', email, phone: '', role: 'customer' };
      users.push(account);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }
    const { password: _password, ...profile } = account;
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(profile));
    setUserProfile(profile);
    setUser({ uid: profile.uid, email: profile.email, displayName: profile.name });
  };

  const requestPhoneOtp = async (phone: string): Promise<string> => {
    const normalized = phone.replace(/\s+/g, '');
    if (!/^\+?[0-9]{9,15}$/.test(normalized)) throw new Error('Enter a valid phone number including country code.');
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    sessionStorage.setItem(`bhashani_otp_${normalized}`, otp);
    return otp;
  };

  const verifyPhoneOtp = async (phone: string, otp: string): Promise<void> => {
    const normalized = phone.replace(/\s+/g, '');
    if (sessionStorage.getItem(`bhashani_otp_${normalized}`) !== otp) throw new Error('That demo code is incorrect or expired.');
    sessionStorage.removeItem(`bhashani_otp_${normalized}`);
    const email = `${normalized.replace(/\D/g, '')}@phone.bhashani.local`;
    const users = getStoredUsers();
    let account = users.find((entry) => entry.email === email);
    if (!account) {
      account = { uid: `phone-demo-${Date.now()}`, name: 'Phone Demo Guest', email, phone: normalized, role: 'customer' };
      users.push(account);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }
    const { password: _password, ...profile } = account;
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(profile));
    setUserProfile(profile);
    setUser({ uid: profile.uid, email: profile.email, displayName: profile.name });
  };

  const signOut = async (): Promise<void> => {
    clearError();
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    setUser(null);
    setUserProfile(null);
  };

  const updateUserProfile = async (data: Partial<UserProfile>): Promise<void> => {
    if (!user || !userProfile) {
      throw new Error('Must be signed in to update profile.');
    }

    const updatedProfile: UserProfile = {
      ...userProfile,
      ...data,
      updatedAt: new Date().toISOString(),
    };

    setUserProfile(updatedProfile);
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(updatedProfile));

    // Update in users database list
    const users = getStoredUsers();
    const idx = users.findIndex((u) => u.uid === user.uid);
    if (idx >= 0) {
      users[idx] = {
        ...users[idx],
        ...data,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }
  };

  const role: UserRole | 'guest' = userProfile?.role || 'guest';
  const isAdmin: boolean = role === 'admin' || user?.email === 'admin@bhashani.com';

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        role,
        isAdmin,
        loading,
        isFirebaseConfigured: false,
        signUp,
        signIn,
        resetPassword,
        signInWithGoogle,
        requestPhoneOtp,
        verifyPhoneOtp,
        signOut,
        updateUserProfile,
        error,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
