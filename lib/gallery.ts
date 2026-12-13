export type GalleryImage = { src: string; label: string };

const dishes: GalleryImage[] = [
  { src: "/images/dishes/chicken-tikka.jpg", label: "Chicken Tikka" },
  { src: "/images/dishes/chicken-biryani.jpg", label: "Chicken Biryani" },
  { src: "/images/dishes/chicken-karahi.jpg", label: "Chicken Karahi" },
  { src: "/images/dishes/chicken-malai-paratha-roll.jpg", label: "Malai Paratha Roll" },
  { src: "/images/dishes/beef-burger.jpg", label: "Beef Burger" },
  { src: "/images/dishes/beef-seekh-kabab.jpg", label: "Beef Seekh Kabab" },
];

const numberedItems: GalleryImage[] = Array.from({ length: 76 }, (_, index) => ({
  src: `/images/items/${index + 1}.webp`,
  label: `Bhashani plate ${String(index + 1).padStart(2, "0")}`,
}));

export const FOOD_GALLERY = [...dishes, ...numberedItems];
