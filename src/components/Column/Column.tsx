import type { OrderTicket } from "../../types";
import { OrderCard } from "../OrderCard";
import styles from "./Column.module.scss";

interface ColumnProps {
  title: string;
  list: OrderTicket[];
  paragraph: string;
  now: number;
}

export function Column({ title, list, paragraph, now }: ColumnProps) {
  return (
    <section className={styles.columnSection}>
      <h2 className={styles.columnTitle}>{title}</h2>
      {list.length !== 0 ? (
        <ul className={styles.columnList}>
          {list.map((order) => {
            return (
              <li className={styles.orders} key={order.orderId}>
                <OrderCard order={order} now={now} />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={styles.noOrders}>{paragraph}</p>
      )}
    </section>
  );
}
