import type { Dish } from "@/components/ui/DishCard";

export const CUISINES = [
  "Chinese",
  "Continental",
  "Italian",
  "South Indian",
  "Shakes & Bites",
] as const;
export type Cuisine = (typeof CUISINES)[number];

// Prices are indicative placeholders consistent with ~₹450 for two.
// TODO: confirm dishes + prices against the current Kikki's menu.
export const MENU: Dish[] = [
  // --- Chinese ---
  {
    name: "Chinese Sizzler",
    cuisine: "Chinese",
    price: "₹320",
    note: "Enough for 3–4. Our most talked-about dish.",
    featured: true,
  },
  {
    name: "Veg Garlic Fried Rice",
    cuisine: "Chinese",
    price: "₹180",
    note: "The star of the show.",
    featured: true,
  },
  {
    name: "Paneer Chilli",
    cuisine: "Chinese",
    price: "₹220",
    note: "A long-standing crowd favourite.",
    featured: true,
  },
  {
    name: "Spring Rolls",
    cuisine: "Chinese",
    price: "₹150",
    note: "Crisp, hot, and moreish.",
    featured: true,
  },
  { name: "Veg Manchurian", cuisine: "Chinese", price: "₹190" },
  { name: "Hakka Noodles", cuisine: "Chinese", price: "₹170" },
  { name: "Manchow Soup", cuisine: "Chinese", price: "₹120", note: "Comfort in a bowl." },
  { name: "Hot & Sour Soup", cuisine: "Chinese", price: "₹120" },

  // --- Continental ---
  {
    name: "White Sauce Pasta",
    cuisine: "Continental",
    price: "₹240",
    note: "Consistently praised — quietly amazing.",
    featured: true,
  },
  {
    name: "Shahi Petro",
    cuisine: "Continental",
    price: "₹260",
    note: "A recurring local favourite.",
    featured: true,
  },
  { name: "Veg Au Gratin", cuisine: "Continental", price: "₹250" },
  { name: "Stuffed Mushrooms", cuisine: "Continental", price: "₹230" },

  // --- Italian ---
  {
    name: "Exotic Veg Pizza",
    cuisine: "Italian",
    price: "₹280",
    note: "Loaded, generous, wood-warm.",
  },
  { name: "Red Sauce Pasta", cuisine: "Italian", price: "₹240" },
  { name: "Margherita Pizza", cuisine: "Italian", price: "₹230" },
  { name: "Cheese Garlic Bread", cuisine: "Italian", price: "₹150" },

  // --- South Indian ---
  { name: "Masala Dosa", cuisine: "South Indian", price: "₹150" },
  { name: "Idli Sambar", cuisine: "South Indian", price: "₹110" },
  { name: "Uttapam", cuisine: "South Indian", price: "₹140" },
  { name: "Filter Coffee", cuisine: "South Indian", price: "₹70" },

  // --- Shakes & Bites ---
  {
    name: "Cold Coffee",
    cuisine: "Shakes & Bites",
    price: "₹130",
    note: "Perfectly balanced — our most-praised single item.",
    featured: true,
  },
  {
    name: "KitKat Shake",
    cuisine: "Shakes & Bites",
    price: "₹160",
    note: "Popular for a reason.",
    featured: true,
  },
  { name: "Oreo Shake", cuisine: "Shakes & Bites", price: "₹160" },
  { name: "Veg Burger", cuisine: "Shakes & Bites", price: "₹120" },
  { name: "Peri Peri Fries", cuisine: "Shakes & Bites", price: "₹130" },
  { name: "Loaded Nachos", cuisine: "Shakes & Bites", price: "₹150" },
];

// The 8 hero items showcased on the homepage (Section 5).
const SIGNATURE_NAMES = [
  "Chinese Sizzler",
  "Cold Coffee",
  "Veg Garlic Fried Rice",
  "White Sauce Pasta",
  "Paneer Chilli",
  "Shahi Petro",
  "KitKat Shake",
  "Spring Rolls",
];

export const SIGNATURE_DISHES: Dish[] = SIGNATURE_NAMES.map((name) => {
  const dish = MENU.find((d) => d.name === name);
  if (!dish) throw new Error(`Signature dish not found in MENU: ${name}`);
  return { ...dish, featured: true };
});
