'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  ShoppingBag,
  Bot,
  X,
  Send,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  ChevronRight,
  ExternalLink,
  UtensilsCrossed,
} from 'lucide-react';
import { RESTAURANT_INFO, MENU_ITEMS } from '@/data/menuData';
import { useCart } from '@/context/CartContext';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  link?: { label: string; href: string; external?: boolean };
  dishes?: { name: string; price: number }[];
}

export const FloatingActions: React.FC = () => {
  const { totalItems, subtotal, setIsCartOpen } = useCart();
  const [chatOpen, setChatOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Assalam-o-Alaikum! Welcome to ${RESTAURANT_INFO.name}.\n\nHours: ${RESTAURANT_INFO.hours}\nAddress: ${RESTAURANT_INFO.address}\nDelivery: Charges and coverage depend on your area; checkout shows the fee for your order.\n\nUse the help topics below for menu, deals, ordering, payment, and contact information.`,
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (chatOpen) {
      scrollToBottom();
    }
  }, [messages, chatOpen]);

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');

    // Generate intelligent restaurant answer based on actual data
    setTimeout(() => {
      const lower = query.toLowerCase();
      let botResponse: ChatMessage;

      if ((lower.includes('location') || lower.includes('address') || lower.includes('where') || lower.includes('map')) &&
          (lower.includes('timing') || lower.includes('hour') || lower.includes('open') || lower.includes('time'))) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `We're open ${RESTAURANT_INFO.hours.toLowerCase()}\n\nVisit us at ${RESTAURANT_INFO.address}`,
          link: {
            label: 'Get Directions on Google Maps',
            href: `https://maps.google.com/?q=${encodeURIComponent(RESTAURANT_INFO.address)}`,
            external: true,
          },
        };
      } else if (lower.includes('timing') || lower.includes('hour') || lower.includes('open') || lower.includes('close') || lower.includes('time')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `Our restaurant kitchen and delivery are open daily from 4:00 PM to 3:00 AM (Late Night Service). Walk-ins and takeaway orders are always welcome!`,
        };
      } else if (lower.includes('location') || lower.includes('address') || lower.includes('where') || lower.includes('map')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `We are located at:\n${RESTAURANT_INFO.address}\n\nYou can visit us for dining or order delivery to your doorstep.`,
          link: {
            label: 'Get Directions on Google Maps',
            href: `https://maps.google.com/?q=${encodeURIComponent(RESTAURANT_INFO.address)}`,
            external: true,
          },
        };
      } else if (lower.includes('whatsapp') || lower.includes('phone') || lower.includes('contact') || lower.includes('call') || lower.includes('number')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `You can reach our manager and delivery dispatch on WhatsApp or call: ${RESTAURANT_INFO.phone}.`,
          link: {
            label: 'Chat Directly on WhatsApp',
            href: `https://wa.me/${RESTAURANT_INFO.phoneClean}?text=Hello%20Bhashani%20Pakwan!`,
            external: true,
          },
        };
      } else if (lower.includes('delivery') || lower.includes('deliver') || lower.includes('rider') || lower.includes('dispatch')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `We deliver in Orangi Town and nearby Karachi areas. ${RESTAURANT_INFO.deliveryNote}. The checkout currently applies PKR 100 delivery below PKR 1,500 and free delivery above PKR 1,500. Please confirm coverage for your exact address with our team.`,
          link: {
            label: 'Explore Menu to Order',
            href: '/menu',
          },
        };
      } else if (lower.includes('login') || lower.includes('signup') || lower.includes('sign in') || lower.includes('register') || lower.includes('account')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `You can log in to your account or register with your delivery address to place orders and view your order history.`,
          link: {
            label: 'Go to Login / Sign Up',
            href: '/login',
          },
        };
      } else if (lower.includes('payment') || lower.includes('pay') || lower.includes('cash') || lower.includes('transfer')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `Checkout supports Cash on Delivery and Online Transfer. For online transfer, follow the checkout instructions and share payment confirmation with restaurant dispatch on WhatsApp.`,
          link: { label: 'Start an Order', href: '/menu' },
        };
      } else if (lower.includes('track') || lower.includes('order status') || lower.includes('order history')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `Your order is sent to our WhatsApp kitchen dispatch. For an update, contact the team with the name and phone number on your order. Sign in to view your order history.`,
          link: { label: 'Contact Order Dispatch', href: `https://wa.me/${RESTAURANT_INFO.phoneClean}`, external: true },
        };
      } else if (lower.includes('allerg') || lower.includes('ingredient') || lower.includes('gluten') || lower.includes('nut')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `For allergy or ingredient questions, please confirm directly with our kitchen before ordering. Recipes and preparation may vary, and we cannot verify allergen safety here.`,
          link: { label: 'Ask the Kitchen on WhatsApp', href: `https://wa.me/${RESTAURANT_INFO.phoneClean}`, external: true },
        };
      } else if (lower.includes('how to order') || lower.includes('order food') || lower.includes('ordering') || lower.includes('checkout')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `Ordering is fast and simple:\n1. Browse our menu and add your favorite dishes to the cart.\n2. Review your cart.\n3. Log in or create an account with your delivery address.\n4. Click 'Place Order' and your complete order is sent directly to WhatsApp!`,
          link: {
            label: 'Browse Menu Now',
            href: '/menu',
          },
        };
      } else if (lower.includes('deal') || lower.includes('combo') || lower.includes('offer')) {
        const deals = MENU_ITEMS.filter((i) => i.category === 'deals');
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `We offer 5 value-packed Hot Deals including crispy Zingers, broast, beef burgers, club sandwiches, and chilled drinks at special rates!`,
          dishes: deals.slice(0, 4).map((d) => ({ name: d.name, price: d.price })),
          link: {
            label: 'View All Hot Deals',
            href: '/deals',
          },
        };
      } else {
        // Search menu items for specific dish keywords
        const matched = MENU_ITEMS.filter(
          (item) =>
            item.name.toLowerCase().includes(lower) ||
            item.category.toLowerCase().includes(lower) ||
            item.description.toLowerCase().includes(lower)
        );

        if (matched.length > 0) {
          const sample = matched.slice(0, 4);
          botResponse = {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: `Here are available items matching "${query}":`,
            dishes: sample.map((d) => ({ name: d.name, price: d.price })),
            link: {
              label: 'View in Full Menu',
              href: `/menu?q=${encodeURIComponent(query)}`,
            },
          };
        } else {
          botResponse = {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: `We serve authentic Karachi Charcoal BBQ, Chicken Karahi, Handi, Biryani, Crispy Broast, Burgers, and Paratha Rolls. Would you like to view our full menu or speak directly with our team?`,
            link: {
              label: 'Open Full Menu',
              href: '/menu',
            },
          };
        }
      }

      setMessages((prev) => [...prev, botResponse]);
    }, 400);
  };

  const handleQuickAction = (actionText: string) => {
    handleSendMessage(actionText);
  };

  return (
    <>
      {/* Floating Chat Container */}
      <div
        style={{
          position: 'fixed',
          right: '16px',
          bottom: totalItems > 0 ? '148px' : '84px',
          zIndex: 960,
          maxWidth: 'calc(100vw - 24px)',
        }}
      >
        {/* Chat Window */}
        {chatOpen && (
          <div
            role="dialog"
            aria-label="Bhashani Restaurant Assistant"
            className="chatbot-window customer-chat-window"
            style={{
              marginBottom: '12px',
              backgroundColor: '#070c1a',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.85), 0 0 30px rgba(212, 163, 89, 0.15)',
              overflow: 'hidden',
              animation: 'fadeIn 0.25s ease-out',
            }}
          >
            {/* Header */}
            <div
              className="customer-chat-header"
              style={{
                padding: '16px 18px',
                backgroundColor: '#0c142b',
                borderBottom: '1px solid rgba(212, 163, 89, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="customer-chat-avatar"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(212, 163, 89, 0.15)',
                    border: '1px solid var(--gold-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--gold-light)',
                  }}
                >
                  <Bot size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>
                    Customer Help Desk
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#25d366' }} />
                    <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Menu · orders · delivery · contact</span>
                  </div>
                </div>
              </div>

              <button
                className="customer-chat-close"
                type="button"
                aria-label="Close assistant"
                onClick={() => setChatOpen(false)}
                style={{
                  color: '#94a3b8',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Action Chips Bar */}
            <div
              className="customer-chat-shortcuts no-scrollbar"
              style={{
                padding: '10px 14px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                overflowY: 'auto',
                backgroundColor: 'rgba(5, 9, 20, 0.6)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                flexShrink: 0,
              }}
            >
              {[
                { label: 'Menu & prices', query: 'View Menu' },
                { label: 'Deals', query: 'Show me your deals' },
                { label: 'How to order', query: 'How to order food' },
                { label: 'Delivery', query: 'Delivery Information' },
                { label: 'Payment', query: 'Payment options' },
                { label: 'Hours & location', query: 'What are your restaurant timings and address?' },
                { label: 'Contact us', query: 'WhatsApp contact number' },
                { label: 'Account & orders', query: 'Login and order history' },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  className="customer-chat-shortcut"
                  onClick={() => handleQuickAction(chip.query)}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(212, 163, 89, 0.1)',
                    border: '1px solid rgba(212, 163, 89, 0.25)',
                    color: '#f3cf8a',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Messages Stream */}
            <div
              className="customer-chat-messages"
              style={{
                flex: 1,
                padding: '16px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    className={`customer-chat-bubble customer-chat-bubble--${msg.sender}`}
                    style={{
                      maxWidth: '85%',
                      padding: '10px 14px',
                      borderRadius: msg.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                      backgroundColor: msg.sender === 'user' ? 'var(--crimson, #b81522)' : 'rgba(16, 26, 52, 0.95)',
                      border: msg.sender === 'user' ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#ffffff',
                      fontSize: '0.86rem',
                      lineHeight: 1.5,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}
                  >
                    {msg.text}

                    {/* Matched Dishes List if any */}
                    {msg.dishes && msg.dishes.length > 0 && (
                      <div className="customer-chat-dishes" style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        {msg.dishes.map((dish) => (
                          <div
                            key={dish.name}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '0.8rem',
                              padding: '3px 0',
                              color: '#cbd5e1',
                            }}
                          >
                            <span>{dish.name}</span>
                            <span style={{ color: 'var(--gold-light)', fontWeight: 700 }}>PKR {dish.price}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Action link */}
                    {msg.link && (
                      <div style={{ marginTop: '8px' }}>
                        {msg.link.external ? (
                          <a
                            href={msg.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              color: 'var(--gold-light)',
                              fontSize: '0.8rem',
                              fontWeight: 700,
                              textDecoration: 'underline',
                            }}
                          >
                            {msg.link.label} <ExternalLink size={13} />
                          </a>
                        ) : (
                          <Link
                            href={msg.link.href}
                            onClick={() => setChatOpen(false)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              color: 'var(--gold-light)',
                              fontSize: '0.8rem',
                              fontWeight: 700,
                              textDecoration: 'underline',
                            }}
                          >
                            {msg.link.label} <ChevronRight size={14} />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="customer-chat-form"
              style={{
                padding: '12px 14px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                backgroundColor: '#0c142b',
                display: 'flex',
                gap: '8px',
              }}
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about timings, menu, or dishes..."
                aria-label="Ask restaurant assistant"
                className="customer-chat-input"
                style={{
                  flex: 1,
                  padding: '9px 14px',
                  backgroundColor: 'rgba(5, 9, 20, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '6px',
                  color: '#ffffff',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                className="customer-chat-send"
                aria-label="Send message"
                style={{
                  padding: '9px 14px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        )}

        {/* Floating Chat Trigger Button */}
        <button
          type="button"
          className={`customer-chat-trigger${chatOpen ? ' is-open' : ''}`}
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label={chatOpen ? 'Close restaurant assistant' : 'Open restaurant assistant'}
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            border: '1.5px solid rgba(212, 163, 89, 0.4)',
            color: '#ffffff',
            background: 'linear-gradient(135deg, #101c38, #070c1a)',
            display: 'grid',
            placeItems: 'center',
            marginLeft: 'auto',
            cursor: 'pointer',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.6), 0 0 16px rgba(212, 163, 89, 0.25)',
            transition: 'transform 0.2s ease',
          }}
        >
          {chatOpen ? <X size={22} /> : <Bot size={24} style={{ color: 'var(--gold-light)' }} />}
        </button>
      </div>

      {/* Floating Bottom Cart Notification Banner */}
      {totalItems > 0 && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 990,
            width: 'calc(100% - 32px)',
            maxWidth: '460px',
            animation: 'fadeIn 0.25s ease-out',
          }}
        >
          <div
            onClick={() => setIsCartOpen(true)}
            style={{
              backgroundColor: '#b81522',
              borderRadius: '8px',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7), 0 0 15px rgba(184, 21, 34, 0.4)',
              cursor: 'pointer',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                  borderRadius: '4px',
                  padding: '2px 8px',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                }}
              >
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </div>
              <div style={{ fontSize: '0.94rem', fontWeight: 700 }}>
                PKR {subtotal.toLocaleString()}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.88rem' }}>
              <span>View Cart &amp; Order</span>
              <ShoppingBag size={17} />
            </div>
          </div>
        </div>
      )}

      {/* Dedicated Floating WhatsApp Contact Button */}
      <div
        style={{
          position: 'fixed',
          bottom: totalItems > 0 ? '84px' : '24px',
          right: '16px',
          zIndex: 950,
        }}
      >
        <a
          href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=Hello%20Bhashani%20Pakwan%20Center!`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: '#25d366',
            boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4), 0 4px 12px rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            textDecoration: 'none',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            transition: 'transform 0.2s ease',
          }}
          title="Direct WhatsApp Order"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </>
  );
};
