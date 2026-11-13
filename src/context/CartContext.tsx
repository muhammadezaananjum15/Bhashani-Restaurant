'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem } from '@/data/menuData';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { mergeCartItem, getCartSubtotal } from '@/lib/cartLogic';

export interface CartItem {
  id: string; // unique item id + size
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  image: string;
  options?: string[];
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, size?: { label: string; price: number }) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOwner, setCartOwner] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const storageKey = user ? `bhashani_cart_${user.uid}` : null;
  // Each signed-in demo account has a separate persistent cart.
  useEffect(() => {
    if (authLoading) return;
    try {
      setCart(storageKey ? JSON.parse(localStorage.getItem(storageKey) || '[]') : []);
      setCartOwner(storageKey);
    } catch {
      setCart([]);
      setCartOwner(storageKey);
    }
  }, [storageKey, authLoading]);

  // Save to local storage on change
  useEffect(() => {
    try {
      if (storageKey && cartOwner === storageKey) localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch {
      // fallback
    }
  }, [cart, storageKey, cartOwner]);

  const addToCart = (item: MenuItem, selectedSize?: { label: string; price: number }): boolean => {
    if (!user) {
      router.push(`/login?redirect=${encodeURIComponent(pathname || '/menu')}`);
      return false;
    }
    const itemPrice = selectedSize ? selectedSize.price : item.price;
    const cartItemId = selectedSize ? `${item.id}-${selectedSize.label}` : item.id;
    const itemName = selectedSize ? `${item.name} (${selectedSize.label})` : item.name;

    setCart((prev) => mergeCartItem(prev, {
          id: cartItemId,
          menuItemId: item.id,
          name: itemName,
          price: itemPrice,
          quantity: 1,
          size: selectedSize?.label,
          image: item.image,
          options: selectedSize ? [selectedSize.label] : [],
        }));

    setIsCartOpen(true);
    return true;
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id === cartItemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getCartSubtotal(cart);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
