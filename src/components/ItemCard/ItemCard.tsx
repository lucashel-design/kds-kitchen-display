import { useState } from "react";
import type { OrderItem } from "../../types";

import styles from "./ItemCard.module.scss";

interface ItemCardProps {
  item: OrderItem;
}

export function ItemCard({ item }: ItemCardProps) {
  const [isCrossedOut, setIsCrossedOut] = useState<boolean>(false);

  function handleClick() {
    if (!isCrossedOut) {
      setIsCrossedOut(true);
    } else {
      setIsCrossedOut(false);
    }
  }

  return (
    <button
      className={isCrossedOut || item.isReady ? styles.crossedOut : styles.notCrossedOut}
      disabled={item.isReady}
      onClick={() => handleClick()}
    >
      {item.quantity} x {item.name} {item.isReady && "(Ready)"}
      {item.observations.length !== 0 && (
        <span className={styles.dishCardObs}>
          {item.observations.join(", ")}
        </span>
      )}
    </button>
  );
}
