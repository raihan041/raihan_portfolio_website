import type { Project } from "@/types/content";

export const posBooking: Project = {
  slug: "pos-booking-management-system",
  title: "POS and Booking Management System",
  shortDescription:
    "Booking and point of sale on one availability model, built so the same slot cannot be sold twice.",
  visibility: "public",
  updated: "2026-12-30",
  featured: true,
  order: 10,
  category: ["Booking and Reservation", "SaaS", "E-commerce and Payments"],
  technologies: [
    ".NET",
    "Next.js",
    "React",
    "SQL Server",
    "Stripe",
    "Azure",
    "Azure DevOps",
    "Vercel",
  ],
  motif: "slots",
  overview: [
    "This system combines bookings and point of sale. Staff can reserve a time slot, take an order, accept payment and assign a team member without switching tools.",
    "Everything rests on one availability model. A resource, such as a room or a piece of equipment, has time slots, and every booking claims a slot on a resource.",
    "We developed it as a software-as-a-service (SaaS) product, and it is in production. Werribee Auto Electrician in Melbourne is one of the businesses using it.",
    "I lead the remote team that builds it at Devizur, and I own the design from domain model to production.",
  ],
  organization: "Devizur",
  industry: "Booking and retail",
  role: "Lead Software Engineer",
  teamContext: "Built with a remote development team that I lead.",
  status: "in production",
  businessProblem:
    "A booking ties up a resource, a time slot and often a member of staff. If two people can reserve the same combination at the same moment, the business has to let one of them down.",
  features: [
    "Resource-based availability and time slots",
    "Bookings and orders",
    "Payments",
    "Staff assignment",
    "Role-based security",
  ],
  contributions: [
    "Designed the booking, order, payment and staff-assignment workflows.",
    "Owned design from domain model to production.",
    "Manage CI/CD and cloud releases on Azure and Vercel.",
  ],
  leadership: [
    "Lead the remote development team.",
    "Plan sprints in Jira and Azure DevOps.",
    "Review code and coach developers.",
  ],
  challenges: [
    {
      problem: "Simultaneous requests can compete for the same resource and time slot.",
      solution:
        "Availability is modelled per resource, and booking operations are concurrency-safe, so competing requests cannot both succeed.",
    },
  ],
  architecture: {
    description:
      "This diagram shows one common way to structure a system of this kind. It is not the production topology.",
    design: "pos-booking-system",
  },
  securityConsiderations: ["Role-based security across the booking, order and payment workflows."],
  relatedProjects: [
    "werribee-auto-electrician",
    "funlab-booking-platform",
    "photography-management-platform",
  ],
  demo: "booking",
  coverImage: "/images/projects/werribee-auto-electrician/03-booking-calendar.jpg",
  coverCaption:
    "Booking calendar from the admin app Devizur delivered for Werribee Auto Electrician. Names are hidden.",
  screenshots: [
    {
      src: "/images/projects/werribee-auto-electrician/02-admin.jpg",
      alt: "Admin dashboard with a menu for products, pricing, bookings, orders and customers",
      caption: "Admin dashboard, delivered for Werribee Auto Electrician.",
    },
    {
      src: "/images/projects/werribee-auto-electrician/01-shop.jpg",
      alt: "Online shop with four dashcams, prices and Add to cart buttons",
      caption: "Online shop, delivered for Werribee Auto Electrician.",
    },
  ],
  links: [
    {
      label: "See it live",
      url: "https://www.werribeeautoelec.com.au/",
    },
    {
      label: "Devizur website",
      url: "https://www.devizur.com/",
    },
  ],
};
