import type { OrderTicket } from "../../types";
import styles from "./OrderCard.module.scss";

interface OrderCardProps {
  order: OrderTicket;
}

export function OrderCard({ order }: OrderCardProps) {
  return (
    <div className={styles.orderCard}>
      <div className={styles.orderDetails}>
        <p className={styles.orderDetailsTxt}>order #: {order.orderId}</p>
        {/*Timer*/}
      </div>
      <h3 className={styles.orderTitle}>Table: {order.tableId}</h3>
      {
        <ul className={styles.dishesList}>
          {order.dishes.map((item, index) => {
            return (
              <li className={styles.dishItem} key={index}>
                <div className={styles.dishCardMain}>
                  {item.quantity} x {item.name}
                </div>
                <div className={styles.dishCardObs}>{item.observations}</div>
              </li>
            );
          })}
        </ul>
      }
      {/*Bump*/}
    </div>
  );
}
