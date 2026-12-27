import type { OrderTicket } from "../../types";

interface ColumnProps {
  title: string;
  list: OrderTicket[];
  paragraph: string;
}

export function Column({ title, list, paragraph }: ColumnProps) {
  return (
    <section className="column-section">
      <h2 className="column-title">{title}</h2>
      {list.length !== 0 ? (
        <ul className="column-list">
          {list.map((order) => {
            return (
              <li className="orders" key={order.orderId}>
                table number: {order.tableId}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="no-orders">{paragraph}</p>
      )}
    </section>
  );
}
