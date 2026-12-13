"use client";
import { useEffect, useState } from "react";

const tones: Record<string, string> = {
  navy: "bg-navy text-white",
  royal: "bg-royal text-white",
  red: "bg-red text-white",
  gold: "bg-gold text-ink",
  paper: "bg-[#EAE5DC] text-ink",
  ink: "bg-ink text-white",
};

const DEFAULT_FOOD_IMAGE = "/images/banners/Hero-1.webp";

const imagePaths: Record<string, string[]> = {
  // Deals
  "deal-01": ["/images/banners/Deal-1.webp"],
  "deal-02": ["/images/banners/Deal-2.webp"],
  "deal-03": ["/images/banners/Deal-3.webp"],
  "deal-04": ["/images/banners/Deal-4.webp"],
  "deal-05": ["/images/banners/Deal-5.webp"],
  deal: ["/images/banners/Deal-1.webp"],

  // Fast food & burgers
  "zinger-burger": ["/images/items/zinger-burger.jpg"],
  "zinger-burger-jumbo": ["/images/items/zinger-burger.jpg"],
  "zinger-spicy-burger": ["/images/items/zinger-burger.jpg"],
  "zinger-cheese-burger": ["/images/items/zinger-burger.jpg"],
  "zinger-paratha-roll": ["/images/items/paratha-roll.jpg"],
  "chicken-burger": ["/images/items/24.webp", "/images/items/zinger-burger.jpg"],
  "chicken-burger-jumbo": ["/images/items/25.webp", "/images/items/zinger-burger.jpg"],
  "chicken-spicy-burger": ["/images/items/25.webp", "/images/items/zinger-burger.jpg"],
  "chicken-cheese-burger": ["/images/items/24.webp", "/images/items/zinger-burger.jpg"],
  "beef-burger": ["/images/dishes/beef-burger.jpg"],
  "beef-burger-jumbo": ["/images/dishes/beef-burger.jpg"],
  "beef-cheese-burger": ["/images/dishes/beef-burger.jpg"],
  "beef-spicy-burger": ["/images/items/24.webp", "/images/dishes/beef-burger.jpg"],
  burger: ["/images/items/zinger-burger.jpg"],

  // Broast
  "broast-chest-qtr": ["/images/dishes/crispy-broast.jpg", "/images/items/27.webp"],
  "crispy-broast": ["/images/dishes/crispy-broast.jpg", "/images/items/27.webp"],
  "spicy-broast": ["/images/items/29.webp", "/images/dishes/crispy-broast.jpg"],
  "mayo-broast": ["/images/items/28.webp", "/images/dishes/crispy-broast.jpg"],
  broast: ["/images/dishes/crispy-broast.jpg", "/images/items/27.webp"],

  // Sandwiches
  "special-club-sandwich": ["/images/items/20.webp"],
  "club-sandwich": ["/images/items/19.webp"],
  "club-cheese-sandwich": ["/images/items/16.webp"],
  "chicken-sandwich": ["/images/items/73.webp"],
  "chicken-cheese-sandwich": ["/images/items/75.webp"],
  "malai-sandwich": ["/images/items/18.webp"],
  "malai-club-sandwich": ["/images/items/18.webp"],
  "malai-club-cheese-sandwich": ["/images/items/16.webp"],
  "crispy-sandwich": ["/images/items/19.webp"],
  "crispy-club-sandwich": ["/images/items/20.webp"],
  "crispy-cheese-sandwich": ["/images/items/16.webp"],
  "b-b-q-sandwich": ["/images/items/17.webp"],
  "b-b-q-club-sandwich": ["/images/items/17.webp"],
  "b-b-q-cheese-sandwich": ["/images/items/17.webp"],
  sandwich: ["/images/items/20.webp"],

  // Rolls & Parathas
  "chicken-malai-roll": ["/images/dishes/chicken-malai-paratha-roll.jpg"],
  "chicken-malai-mayo-garlic-roll": ["/images/dishes/chicken-malai-paratha-roll.jpg"],
  "chicken-malai-cheese-roll": ["/images/dishes/chicken-malai-paratha-roll.jpg"],
  "chicken-malai-paratha-roll": ["/images/dishes/chicken-malai-paratha-roll.jpg"],
  roll: ["/images/items/paratha-roll.jpg", "/images/dishes/chicken-malai-paratha-roll.jpg"],

  // BBQ Chicken & Beef
  "chicken-tikka-chest": ["/images/dishes/chicken-tikka.jpg"],
  "chicken-malai-tikka": ["/images/items/60.webp", "/images/dishes/chicken-tikka.jpg"],
  "chicken-boti": ["/images/items/60.webp", "/images/dishes/chicken-tikka.jpg"],
  "chicken-malai-boti": ["/images/items/60.webp", "/images/dishes/chicken-tikka.jpg"],
  "chicken-reshmi-kabab": ["/images/items/76.webp", "/images/dishes/chicken-tikka.jpg"],
  "beef-bihari-boti": ["/images/items/f07be7cc-4304-4748-b720-0203e3c855e6.webp", "/images/dishes/beef-seekh-kabab.jpg"],
  "beef-seekh-kabab": ["/images/dishes/beef-seekh-kabab.jpg"],
  "beef-gola-kabab": ["/images/dishes/beef-seekh-kabab.jpg"],
  bbq: ["/images/dishes/chicken-tikka.jpg"],

  // Karahi & Handi
  "chicken-karahi": ["/images/dishes/chicken-karahi.jpg", "/images/items/chicken-karahi.jpg"],
  "chicken-karahi-full": ["/images/dishes/chicken-karahi.jpg", "/images/items/chicken-karahi.jpg"],
  "chicken-white-karahi": ["/images/items/white-karahi.jpg", "/images/dishes/chicken-karahi.jpg"],
  "chicken-shenwari-karahi": ["/images/items/chicken-karahi.jpg", "/images/dishes/chicken-karahi.jpg"],
  "chicken-green-karahi": ["/images/items/chicken-karahi.jpg", "/images/dishes/chicken-karahi.jpg"],
  karahi: ["/images/dishes/chicken-karahi.jpg", "/images/items/chicken-karahi.jpg"],
  "chicken-handi": ["/images/items/chicken-handi.jpg"],
  "chicken-reshmi-paneer-handi": ["/images/items/chicken-handi.jpg"],
  "chicken-makhni-handi": ["/images/items/chicken-handi.jpg"],
  handi: ["/images/items/chicken-handi.jpg"],

  // Biryani
  "chicken-biryani": ["/images/dishes/chicken-biryani.jpg", "/images/items/biryani.jpg"],
  "beef-biryani": ["/images/items/biryani.jpg", "/images/dishes/chicken-biryani.jpg"],
  "biryani-simple": ["/images/items/biryani.jpg", "/images/dishes/chicken-biryani.jpg"],
  biryani: ["/images/dishes/chicken-biryani.jpg", "/images/items/biryani.jpg"],

  // Chinese
  "chicken-fried-rice": ["/images/items/55.webp"],
  "egg-fried-rice": ["/images/items/55.webp"],
  "chicken-masala-rice": ["/images/items/55.webp"],
  "chicken-shashlik-with-rice": ["/images/items/30.webp"],
  "chicken-schezwan-with-rice": ["/images/items/44.webp"],
  "chicken-manchurian-with-rice": ["/images/items/46.webp"],
  "chicken-chilli-dry-with-rice": ["/images/items/50.webp"],
  "chicken-chilli-vegetable-with-rice": ["/images/items/52.webp"],
  "chicken-chowmein": ["/images/items/45.webp"],
  "chicken-spegaties": ["/images/items/45.webp"],
  chinese: ["/images/items/30.webp"],

  // Fries
  "french-fries": ["/images/dishes/mayo-fries.jpg"],
  "fries-flavour": ["/images/dishes/mayo-fries.jpg"],
  "mayo-fries": ["/images/dishes/mayo-fries.jpg"],
  fries: ["/images/dishes/mayo-fries.jpg"],

  // Sides & Drinks
  chapati: ["/images/items/paratha-roll.jpg"],
  "puri-paratha": ["/images/items/paratha-roll.jpg"],
  raita: ["/images/banners/About-1.webp"],
  salad: ["/images/banners/About-1.webp"],
  coleslaw: ["/images/banners/About-1.webp"],
  "extra-mayo": ["/images/dishes/mayo-fries.jpg"],
  "extra-bun": ["/images/items/zinger-burger.jpg"],
  sting: ["/images/dishes/cold-drinks.jpg"],
  "cold-drink-500ml": ["/images/dishes/cold-drinks.jpg"],
  "cold-drink-1-ltr": ["/images/dishes/cold-drinks.jpg"],
  "cold-drink-1-5-ltr": ["/images/dishes/cold-drinks.jpg"],
  "cold-drink-jumbo": ["/images/dishes/cold-drinks.jpg"],
  "cold-drink-tin-pack": ["/images/dishes/cold-drinks.jpg"],
  drink: ["/images/dishes/cold-drinks.jpg"],
};

export default function PhotoFrame({
  slug,
  fallback,
  label,
  tone = "navy",
  className = "",
  dataCursor,
}: {
  slug?: string;
  fallback?: string;
  label: string;
  tone?: string;
  className?: string;
  dataCursor?: string;
}) {
  const initial =
    [slug, fallback].filter(Boolean).flatMap((key) => imagePaths[key!] ?? [])[0] ?? DEFAULT_FOOD_IMAGE;
  const [src, setSrc] = useState<string>(initial);

  useEffect(() => {
    let dead = false;
    const candidates = [
      ...[slug, fallback].filter(Boolean).flatMap((key) => imagePaths[key!] ?? []),
      DEFAULT_FOOD_IMAGE,
    ];
    const go = (paths: string[]) => {
      const [path, ...rest] = paths;
      if (!path) return;
      const im = new window.Image();
      im.onload = () => !dead && setSrc(path);
      im.onerror = () => go(rest);
      im.src = path;
    };
    go(candidates);
    return () => {
      dead = true;
    };
  }, [slug, fallback]);

  const isAbsolute = /\babsolute\b/.test(className);
  return (
    <div data-cursor={dataCursor} className={`${isAbsolute ? "" : "relative "}overflow-hidden ${tones[tone] ?? tones.navy} ${className}`}>
      <img src={src} alt={label} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}
