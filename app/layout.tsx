import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhashani Restaurant — Fast Food & B.B.Q, Orangi Town Karachi",
  description:
    "Bhashani Pakwan Center: zingers, broast, B.B.Q, karahi, handi and biryani in Orangi Town, Karachi. Come hungry, leave happy.",
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Noto+Nastaliq+Urdu:wght@400;700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
