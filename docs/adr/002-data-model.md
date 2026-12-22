# ADR 2: Track readiness per dish and completion per order

## Context
An order often has dishes from several stations. The pass must wait
until every dish is ready before sending the table. With a single flag
on the order, table 7's salad could go out while the burger is left
behind, and the pass could close the order as complete.

## Options
1. One status on the whole order: simpler, but hides unfinished dishes.
2. `isReady` on each dish and `isDone` on the order.

## Decision
Option 2. `isReady` means a station finished its dish. `isDone` means
the pass closed the order after the dishes left for the table. All
dishes being ready does not close the order: it is waiting at the pass.

## Consequences
- A station bump sets `isReady` only on that station's dishes.
- A pass bump sets only `isDone`, so the dish information is kept.
- Recall from the pass: `isDone` goes back to false, dishes unchanged.
- Recall from a station: the order reopens and only that station's
  dishes go back to not ready.
- Station screens must ignore orders that are done.