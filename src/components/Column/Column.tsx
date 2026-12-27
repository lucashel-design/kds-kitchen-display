import type { OrderTicket } from "../../types";
import styles from "./Column.module.scss";

interface ColumnProps {
  title: string;
  list: OrderTicket[];
  paragraph: string;
}

export function Column({ title, list, paragraph }: ColumnProps) {
  return (
    <section className={styles.columnSection}>
      <h2 className={styles.columnTitle}>{title}</h2>
      {list.length !== 0 ? (
        <ul className={styles.columnList}>
          {list.map((order) => {
            return (
              <li className={styles.orders} key={order.orderId}>
                table number: {order.tableId}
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
