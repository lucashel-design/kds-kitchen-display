import type { OrderTicket, Urgency } from "./types";

export const ATTENTION_MINUTES = 10;
export const LATE_MINUTES = 15;

export function areAllDishesReady(order: OrderTicket): boolean {
  const allDishesReady = order.dishes.every((item) => item.isReady);

  return allDishesReady;
}

export function getUrgency(createdAt: number, now: number): Urgency {
  const durationSeconds = Math.floor((now - createdAt) / 1000);
  const minutes = Math.floor(durationSeconds / 60);

  if (minutes >= LATE_MINUTES) {
    return "late";
  }

  if (minutes >= ATTENTION_MINUTES) {
    return "attention";
  }

  return "normal";
}
