// The work station/section
export type Station = "hot" | "cold" | "desserts";

// The urgency status
export type Urgency = "normal" | "attention" | "late";

// One dish on the fixed menu
export type MenuItem = {
  name: string;
  station: Station;
  possibleNotes: string[];
};

// One dish inside an order
export type OrderItem = {
  name: string;
  quantity: number;
  observations: string[];
  isReady: boolean;
  station: Station;
};

// The ticket
export type OrderTicket = {
  orderId: number;
  tableId: number;
  dishes: OrderItem[];
  isDone: boolean;
  createdAt: number;
};
