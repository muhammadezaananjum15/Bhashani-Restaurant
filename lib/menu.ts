export type Item = { n: string; p: number | number[] | null };
export type Category = { id: string; name: string; tone: "red" | "royal" | "gold" | "ink"; cols?: string[]; items: Item[] };

const i = (n: string, p: number | number[] | null): Item => ({ n, p });

export const WHATSAPP_NUMBER = "923145118338";
export const PHONE = "+92 314 511 83 38";
export const WHATSAPP = "https://wa.me/923145118338?text=Assalam%20o%20Alaikum%2C%20I%27d%20like%20to%20place%20an%20order.";
export const ADDRESS = "Plot No. 32, Akbar Shaheed Chowk, Sector-14/A, Orangi Town, Karachi.";

export const categories: Category[] = [
  { id: "fast-food", name: "Fast Food", tone: "red", items: [
    i("Broast Chest (Qtr)", 500), i("Crispy Broast", 520), i("Spicy Broast", 520), i("Mayo Broast", 580),
    i("Zinger Burger", 400), i("Zinger Burger (Jumbo)", 600), i("Zinger Spicy Burger", 420), i("Zinger Cheese Burger", 460),
    i("Zinger Paratha Roll", 350), i("Chicken Burger", 320), i("Chicken Burger (Jumbo)", 420), i("Chicken Spicy Burger", 340),
    i("Chicken Cheese Burger", 380), i("Beef Burger", 350), i("Beef Burger (Jumbo)", 450), i("Beef Cheese Burger", 400), i("Beef Spicy Burger", 370) ] },
  { id: "sandwich", name: "Sandwich", tone: "royal", items: [
    i("Special Club Sandwich", 400), i("Club Sandwich", 380), i("Club Cheese Sandwich", 420), i("Chicken Sandwich", 320),
    i("Chicken Cheese Sandwich", 360), i("Malai Sandwich", 380), i("Malai Club Sandwich", 420), i("Malai Club Cheese Sandwich", 450),
    i("Crispy Sandwich", 380), i("Crispy Club Sandwich", 420), i("Crispy Cheese Sandwich", 420),
    i("B.B.Q Sandwich", 380), i("B.B.Q Club Sandwich", 420), i("B.B.Q Cheese Sandwich", 420) ] },
  { id: "roll", name: "Rolls", tone: "gold", items: [
    i("Chicken Roll", 170), i("Chicken Mayo Garlic Roll", 230), i("Chicken Cheese Roll", 230), i("Chicken Malai Roll", 220),
    i("Chicken Malai Mayo Garlic Roll", 250), i("Chicken Malai Cheese Roll", 250), i("Beef Kabab Roll", 170),
    i("Beef Kabab Mayo Garlic Roll", 230), i("Beef Kabab Cheese Roll", 230), i("Beef Boti Roll", 200),
    i("Beef Boti Mayo Garlic Roll", 250), i("Beef Boti Cheese Roll", 250) ] },
  { id: "bbq-chicken", name: "B.B.Q Chicken", tone: "red", items: [
    i("Chicken Tikka (Chest)", 450), i("Chicken Malai Tikka", 500), i("Chicken Boti", 440), i("Chicken Malai Boti", 480), i("Chicken Reshmi Kabab", 400) ] },
  { id: "bbq-beef", name: "B.B.Q Beef", tone: "ink", items: [
    i("Beef Bihari Boti", 500), i("Beef Seekh Kabab", 440), i("Beef Gola Kabab", 440) ] },
  { id: "karahi", name: "Chicken Karahi", tone: "royal", cols: ["Half", "Full"], items: [
    i("Chicken Karahi", [900, 1800]), i("Chicken White Karahi", [1000, 2000]), i("Chicken Shenwari Karahi", [900, 1800]), i("Chicken Green Karahi", [1000, 2000]) ] },
  { id: "handi", name: "Chicken Handi", tone: "gold", cols: ["Half", "Full"], items: [
    i("Chicken Handi", [1000, 2000]), i("Chicken Reshmi Paneer Handi", [1100, 2200]), i("Chicken Makhni Handi", [1100, 2200]) ] },
  { id: "biryani", name: "Biryani", tone: "red", items: [ i("Chicken Biryani", 300), i("Beef Biryani", 300), i("Biryani (Simple)", 180) ] },
  { id: "chinese", name: "Chinese", tone: "ink", items: [
    i("Chicken Fried Rice", 450), i("Egg Fried Rice", 400), i("Chicken Masala Rice", 450), i("Chicken Shashlik with Rice", 650),
    i("Chicken Schezwan with Rice", 650), i("Chicken Manchurian with Rice", 650), i("Chicken Chilli Dry with Rice", 650),
    i("Chicken Chilli Vegetable with Rice", 650), i("Chicken Chowmein", 600), i("Chicken Spegaties", 600) ] },
  { id: "fries", name: "Fries", tone: "gold", items: [ i("French Fries", 130), i("Fries (Flavour)", 150), i("Mayo Fries", 200) ] },
  { id: "sides", name: "Sides & Drinks", tone: "royal", items: [
    i("Chapati", 20), i("Puri Paratha", 100), i("Raita", 30), i("Salad", 50), i("Sting", 120), i("Cold Drink (500ml)", 110),
    i("Cold Drink (1 Ltr.)", 170), i("Cold Drink (1.5 Ltr.)", null), i("Cold Drink (Jumbo)", null), i("Cold Drink (Tin Pack)", 120),
    i("Extra Mayo", 100), i("Extra Bun", 50), i("Coleslaw", 50) ] },
];

export const lowest = (c: Category) =>
  Math.min(...c.items.map((x) => (x.p === null ? Infinity : Array.isArray(x.p) ? x.p[0] : x.p)));

export const deals = [
  { no: "01", price: 899, items: ["1 Zinger Burger", "1 Club Sandwich", "1 French Fries", "1 Drink 500ml"] },
  { no: "02", price: 849, items: ["2 Beef Burger", "1 Flavour Fries", "1 Drink 500ml"] },
  { no: "03", price: 1549, items: ["2 Chicken Burger", "1 Beef Burger", "1 Mayo Fries", "1 Ltr Drink"] },
  { no: "04", price: 2199, items: ["2 Zinger Burger", "2 Chest Broast", "1 Club Sandwich", "1 Ltr Drink"] },
  { no: "05", price: 1999, items: ["5 Zinger Burger", "1 Ltr Drink"] },
];

export type Kind = "burger" | "broast" | "sandwich" | "roll" | "bbq" | "karahi" | "biryani" | "fries" | "drink" | "chinese" | "deal";
export const kindOf = (cat: string, name: string): Kind => {
  if (/Burger/.test(name)) return "burger";
  if (/Broast/.test(name)) return "broast";
  if (/Roll/.test(name)) return "roll";
  if (/Cold Drink|Sting/.test(name)) return "drink";
  const m: Record<string, Kind> = { sandwich: "sandwich", roll: "roll", "bbq-chicken": "bbq", "bbq-beef": "bbq", karahi: "karahi", handi: "karahi", biryani: "biryani", chinese: "chinese", fries: "fries" };
  return m[cat] ?? "fries";
};
export const kindOfCat = (c: Category): Kind => kindOf(c.id, c.id === "fast-food" ? "Burger" : c.id === "sides" ? "Cold Drink" : c.name);

export const signature = [
  { name: "Zinger Burger", price: 400, desc: "Crunchy zinger fillet, fresh lettuce, house sauce.", kind: "burger" as Kind, tone: "red", key: "fast-food:Zinger Burger" },
  { name: "Chicken Malai Tikka", price: 500, desc: "Creamy, tender, charred off the grill.", kind: "bbq" as Kind, tone: "navy", key: "bbq-chicken:Chicken Malai Tikka" },
  { name: "Chicken Karahi (Full)", price: 1800, desc: "Served hot in the pot, made for sharing.", kind: "karahi" as Kind, tone: "red", key: "karahi:Chicken Karahi:Full" },
  { name: "Crispy Broast", price: 520, desc: "Golden, crackling and juicy to the bone.", kind: "broast" as Kind, tone: "gold", key: "fast-food:Crispy Broast" },
  { name: "Chicken Biryani", price: 300, desc: "Fragrant rice and spiced chicken on one plate.", kind: "biryani" as Kind, tone: "navy", key: "biryani:Chicken Biryani" },
  { name: "Mayo Fries", price: 200, desc: "Hot fries under creamy garlic mayo.", kind: "fries" as Kind, tone: "gold", key: "fries:Mayo Fries" },
];

export const slugify = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

