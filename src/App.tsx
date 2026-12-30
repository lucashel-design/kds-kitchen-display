import { sampleOrders } from "./sampleOrders";
import { areAllDishesReady } from "./orderRules";
import { Column } from "./components/Column";
import styles from "./App.module.scss";
import { useEffect, useState } from "react";

function App() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(timer, 1000);

    function timer() {
      setNow(() => Date.now());
    }

    function stopInterval() {
      clearInterval(interval);
    }

    return stopInterval;
  }, []);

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
          now={now}
        />
        <Column
          title={"Ready:"}
          list={readyOrders}
          paragraph={"There are no orders ready."}
          now={now}
        />
      </div>
    </>
  );
}

export default App;
