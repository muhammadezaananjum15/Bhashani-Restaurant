import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { FloatingActions } from '@/components/FloatingActions';
import { SiteMotion } from '@/components/SiteMotion';

export const metadata: Metadata = {
  metadataBase: new URL('https://bhashanipakwan.com'),
  title: "Bhashani Restaurant | Karachi BBQ, Biryani & More",
  description: "Gather around the table at Bhashani Restaurant in Orangi Town, Karachi. Enjoy fresh charcoal BBQ, karahi, biryani, broast and more, every evening.",
  keywords: [
    "Bhashani Pakwan Center",
    "Bhashani Restaurant",
    "Karachi Fast Food",
    "Karachi BBQ",
    "Orangi Town Food",
    "Chicken Karahi",
    "Handi",
    "Zinger Burger Karachi",
    "Broast Karachi"
  ],
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: "Bhashani Restaurant | Karachi BBQ, Biryani & More",
    description: "Fresh charcoal BBQ, karahi, biryani and warm hospitality in Orangi Town, Karachi.",
    url: 'https://bhashanipakwan.com',
    siteName: 'Bhashani Pakwan Center',
    images: [
      {
        url: '/images/logo.png',
        width: 800,
        height: 800,
        alt: 'Bhashani Pakwan Center Logo',
      },
    ],
    locale: 'en_PK',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <SiteMotion>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)' }}>
              <Header />
              <main id="site-main" style={{ flex: 1 }}>{children}</main>
              <Footer />
              <CartDrawer />
              <FloatingActions />
            </div>
            </SiteMotion>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
