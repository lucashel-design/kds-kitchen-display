import type { OrderTicket } from "./types";

export function areAllDishesReady(order: OrderTicket): boolean {
  const allDishesReady = order.dishes.every((item) => item.isReady);

  return allDishesReady;
}
