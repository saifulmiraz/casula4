import type { SearchResult } from "@/types";

/**
 * The searchable list of what the shop stocks. In the production CMS build
 * this array is generated at build time from the produce collection so it can
 * never drift from the catalogue.
 */
export const STOCK: string[] = [
  "Apples", "Bananas", "Oranges", "Mandarins", "Lemons", "Limes", "Grapes",
  "Strawberries", "Blueberries", "Raspberries", "Cherries", "Mangoes",
  "Pineapple", "Watermelon", "Rockmelon", "Kiwifruit", "Pears", "Peaches",
  "Nectarines", "Plums", "Avocado", "Tomatoes", "Roma Tomatoes", "Cucumber",
  "Lettuce", "Baby Spinach", "Kale", "Broccoli", "Cauliflower", "Carrots",
  "Potatoes", "Sweet Potato", "Brown Onions", "Red Onions", "Garlic", "Ginger",
  "Capsicum", "Chillies", "Zucchini", "Eggplant", "Pumpkin", "Beans", "Peas",
  "Corn", "Mushrooms", "Celery", "Beetroot", "Okra", "Bitter Gourd",
  "Snake Beans", "Coriander (Cilantro)", "Mint", "Basil", "Parsley", "Dill",
  "Curry Leaves", "Spring Onions", "Leek", "Eggs", "Free-range Eggs", "Milk",
  "Butter", "Rice", "Basmati Rice", "Pasta", "Lentils", "Chickpeas",
  "Olive Oil", "Olives", "Feta", "Dates", "Almonds", "Cashews", "Walnuts",
  "Pistachios", "Dried Apricots",
];

/** Common alternative names mapped to the canonical stock item. */
export const SYNONYMS: Record<string, string> = {
  cilantro: "Coriander (Cilantro)",
  "bell pepper": "Capsicum",
  aubergine: "Eggplant",
  scallion: "Spring Onions",
  "spring onion": "Spring Onions",
  rocket: "Baby Spinach",
};

/** Filter stock by query, including synonym matches. */
export function searchStock(query: string): SearchResult {
  const q = query.trim().toLowerCase();
  if (!q) return { query: q, matches: [] };

  const synonym = SYNONYMS[q];
  const matches = STOCK.filter(
    (item) =>
      item.toLowerCase().includes(q) || (synonym ? item === synonym : false),
  );

  return { query: q, matches };
}
