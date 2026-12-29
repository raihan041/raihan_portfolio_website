/** Text and grid for the booking simulation. A project shows it with `demo: "booking"`. */
export const bookingDemo = {
  title: "Two customers, one slot",
  intro:
    "Preventing double bookings was a core requirement of the POS and booking system I designed. Send two requests at once and see why checking first is not enough.",
  note: "This is a simulation in your browser, not a live system.",
  unguardedLabel: "Check, then book",
  guardedLabel: "Concurrency-safe",
  runLabel: "Send both requests",
  againLabel: "Send both again",
  resources: ["Studio 1", "Studio 2", "Studio 3"],
  times: ["10:00", "11:00", "12:00", "13:00"],
  /** The slot both customers want. */
  contested: { row: 1, col: 1 },
  booked: [
    { row: 0, col: 0 },
    { row: 0, col: 2 },
    { row: 1, col: 3 },
    { row: 2, col: 1 },
  ],
  status: {
    idle: "Customers A and B both want Studio 2 at 11:00.",
    sent: "Both requests arrive in the same instant.",
    checked: "Both checks find the slot free, because neither booking is saved yet.",
    checkedGuarded: "Both requests try to claim the slot. The claim allows one owner.",
    done: "Both are confirmed, and the slot is sold twice.",
    doneGuarded: "Customer {winner} gets the slot. Customer {loser} is offered another time.",
  },
};

export type BookingDemoContent = typeof bookingDemo;
