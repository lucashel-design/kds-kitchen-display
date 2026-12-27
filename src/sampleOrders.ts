import type { OrderTicket } from "./types";

const MINUTE = 60 * 1000;

// Fixed orders used to build the screen before the order generator exists
export const sampleOrders: OrderTicket[] = [
  {
    orderId: 1,
    tableId: 7,
    isDone: false,
    createdAt: Date.now() - 8 * MINUTE,
    dishes: [
      { name: "Caesar Salad", quantity: 1, observations: ["no croutons"], isReady: true, station: "cold" },
      { name: "Cheeseburger", quantity: 2, observations: ["gluten free", "no onion"], isReady: false, station: "hot" },
      { name: "Cheeseburger", quantity: 1, observations: ["no onion"], isReady: true, station: "hot" },
    ],
  },
  {
    orderId: 2,
    tableId: 3,
    isDone: false,
    createdAt: Date.now() - 12 * MINUTE,
    dishes: [
      { name: "Grilled Salmon", quantity: 1, observations: [], isReady: true, station: "hot" },
      { name: "Tomato Gazpacho", quantity: 1, observations: ["no garlic"], isReady: true, station: "cold" },
    ],
  },
  {
    orderId: 3,
    tableId: 12,
    isDone: false,
    createdAt: Date.now() - 2 * MINUTE,
    dishes: [
      { name: "Crema Catalana", quantity: 2, observations: [], isReady: false, station: "desserts" },
    ],
  },
  {
    orderId: 4,
    tableId: 5,
    isDone: true,
    createdAt: Date.now() - 25 * MINUTE,
    dishes: [
      { name: "Roast Chicken", quantity: 1, observations: ["no skin"], isReady: true, station: "hot" },
    ],
  },
];