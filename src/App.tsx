import { sampleOrders } from "./sampleOrders";
import { areAllDishesReady } from "./orderRules";

function App() {
  const preparingOrders = sampleOrders.filter(
    (order) => !areAllDishesReady(order) && !order.isDone,
  );
  const readyOrders = sampleOrders.filter(
    (order) => areAllDishesReady(order) && !order.isDone,
  );

  return (
    <>
      <h1>KDS</h1>
      <section className="preparing-section">
        <h2 className="preparing-title">Preparing:</h2>
        {preparingOrders.length !== 0 ? (
          <ul className="preparing-list">
            {preparingOrders.map((order) => {
              return (
                <li className="preparing-orders" key={order.orderId}>
                  table number: {order.tableId}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="no-preparing-orders">
            There are no orders being prepared.
          </p>
        )}
      </section>
      <section className="ready-section">
        <h2 className="ready-title">Ready:</h2>
        {readyOrders.length !== 0 ? (
          <ul className="ready-list">
            {readyOrders.map((order) => {
              return (
                <li className="ready-orders" key={order.orderId}>
                  table number: {order.tableId}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="no-ready-orders">There are no orders ready.</p>
        )}
      </section>
    </>
  );
}

export default App;
