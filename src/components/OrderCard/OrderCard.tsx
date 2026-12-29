import { formatWaitingTime } from "../../formatTime";
import { getUrgency } from "../../orderRules";
import type { OrderTicket } from "../../types";
import { ItemCard } from "../ItemCard";

import styles from "./OrderCard.module.scss";

interface OrderCardProps {
  order: OrderTicket;
  now: number;
}

export function OrderCard({ order, now }: OrderCardProps) {

  const urgency = getUrgency(order.createdAt, now);

  return (
    <div className={`${styles[urgency]} ${styles.orderCard}`}>
      <div className={styles.orderDetails}>
        <p className={styles.orderDetailsTxt}>order #: {order.orderId}</p>
        <p className={styles.timer}>{formatWaitingTime(order.createdAt, now)}</p>
      </div>
      <h3 className={styles.orderTitle}>Table: {order.tableId}</h3>
      {
        <ul className={styles.dishesList}>
          {order.dishes.map((item, index) => {
            return (
              <li className={styles.dishItem} key={index}>
                <ItemCard item={item} />
              </li>
            );
          })}
        </ul>
      }
      {/*Bump*/}
    </div>
  );
}
