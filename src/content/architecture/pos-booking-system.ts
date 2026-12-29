import type { ArchitectureDesign } from "@/types/content";

export const posBookingSystem: ArchitectureDesign = {
  slug: "pos-booking-system",
  title: "POS and Booking System",
  basis: "illustrative",
  visibility: "public",
  order: 10,
  summary:
    "Online bookings and counter sales share one availability model, so a walk-in and a web customer cannot take the same slot.",
  decisions: [
    {
      title: "The database settles conflicts",
      detail:
        "A slot is claimed inside a transaction with a uniqueness rule. Application checks only improve the message.",
    },
    {
      title: "Payments are confirmed by callback",
      detail:
        "The slot is held while payment is pending and released if confirmation does not arrive.",
    },
  ],
  nodes: [
    {
      id: "web",
      label: "Booking site",
      kind: "client",
      col: 0,
      row: 0,
      description: "Customers search for free slots and book online.",
    },
    {
      id: "pos",
      label: "Point of sale",
      kind: "client",
      col: 0,
      row: 2,
      description: "Staff take walk-in bookings, orders and payments at the counter.",
    },
    {
      id: "api",
      label: "Application API",
      kind: "service",
      col: 1,
      row: 1,
      description:
        "One entry point for both channels. Checks the caller's role, then runs the booking and order use cases.",
    },
    {
      id: "avail",
      label: "Availability",
      kind: "service",
      col: 2,
      row: 0,
      description:
        "Works out free slots per resource from opening hours, existing bookings and staff assignment.",
    },
    {
      id: "booking",
      label: "Bookings and orders",
      kind: "service",
      col: 2,
      row: 1,
      description:
        "Claims a slot, creates the order and moves both through their states in one transaction.",
    },
    {
      id: "payment",
      label: "Payments",
      kind: "service",
      col: 2,
      row: 2,
      description:
        "Starts payments and handles gateway callbacks. Repeated callbacks have no extra effect.",
    },
    {
      id: "cache",
      label: "Cache",
      kind: "data",
      col: 3,
      row: 0,
      description:
        "Holds computed availability for fast searching. It is never trusted when a booking is written.",
    },
    {
      id: "db",
      label: "Relational database",
      kind: "data",
      col: 3,
      row: 1,
      description:
        "The source of truth. A uniqueness rule on resource and slot rejects the second of two competing bookings.",
    },
    {
      id: "gateway",
      label: "Payment gateway",
      kind: "external",
      col: 3,
      row: 2,
      description: "The external provider that authorises and captures card payments.",
    },
  ],
  edges: [
    { from: "web", to: "api" },
    { from: "pos", to: "api" },
    { from: "api", to: "avail" },
    { from: "api", to: "booking" },
    { from: "api", to: "payment" },
    { from: "avail", to: "cache" },
    { from: "booking", to: "db", label: "claim slot" },
    { from: "payment", to: "gateway" },
  ],
};
