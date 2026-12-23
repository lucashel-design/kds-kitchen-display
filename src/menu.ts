import type { MenuItem } from "./types";

// Fixed menu: the order generator picks dishes from here
export const menu: MenuItem[] = [
  // Hot
  {
    name: "Cheeseburger",
    station: "hot",
    possibleNotes: ["gluten free", "no onion", "medium rare"],
  },
  {
    name: "Grilled Sirloin",
    station: "hot",
    possibleNotes: ["rare", "medium rare", "well done"],
  },
  {
    name: "Roast Chicken",
    station: "hot",
    possibleNotes: ["no skin", "sauce on the side"],
  },
  {
    name: "Mushroom Risotto",
    station: "hot",
    possibleNotes: ["dairy free", "no parmesan"],
  },
  {
    name: "Grilled Salmon",
    station: "hot",
    possibleNotes: ["well done", "no butter", "sauce on the side"],
  },

  // Cold
  {
    name: "Caesar Salad",
    station: "cold",
    possibleNotes: ["no anchovies", "no croutons", "dressing on the side"],
  },
  {
    name: "Beef Tartare",
    station: "cold",
    possibleNotes: ["no egg", "extra spicy", "gluten free"],
  },
  {
    name: "Tomato Gazpacho",
    station: "cold",
    possibleNotes: ["no garlic", "no croutons"],
  },
  {
    name: "Burrata with Tomatoes",
    station: "cold",
    possibleNotes: ["no nuts", "no basil"],
  },

  // Desserts
  {
    name: "Chocolate Brownie",
    station: "desserts",
    possibleNotes: ["no nuts", "no ice cream"],
  },
  {
    name: "Basque Cheesecake",
    station: "desserts",
    possibleNotes: ["no berry sauce", "birthday candle"],
  },
  {
    name: "Crema Catalana",
    station: "desserts",
    possibleNotes: ["no cinnamon", "lactose free"],
  },
];