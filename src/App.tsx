import { sampleOrders } from "./sampleOrders";
import { areAllDishesReady } from "./orderRules";
import { Column } from "./components/Column";
import styles from "./App.module.scss";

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

      <div className={styles.columnSections}>
        <Column
          title={"Preparing:"}
          list={preparingOrders}
          paragraph={"There are no orders being prepared."}
        />
        <Column
          title={"Ready:"}
          list={readyOrders}
          paragraph={"There are no orders ready."}
        />
      </div>
    </>
  );
}

export default App;
