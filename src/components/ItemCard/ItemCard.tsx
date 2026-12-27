import { useState } from "react";
import type { OrderItem } from "../../types";

import styles from "./ItemCard.module.scss"

interface ItemCardProps {
  item: OrderItem;
}

export function ItemCard({ item }: ItemCardProps) {
  const [isCrossedOut, setIsCrossedOut] = useState<boolean>(false);

  return (
    <button
      className={!isCrossedOut ? styles.notCrossedOut : styles.crossedOut}
      onClick={() =>
        !isCrossedOut ? setIsCrossedOut(true) : setIsCrossedOut(false)
      }
    >
      {item.quantity} x {item.name}
      {item.observations.length !== 0 && (
        <span className={styles.dishCardObs}>
          {item.observations.join(", ")}
        </span>
      )}
    </button>
  );
}
