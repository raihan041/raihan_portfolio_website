import type { Project } from "@/types/content";

export const werribee: Project = {
  slug: "werribee-auto-electrician",
  title: "Werribee Auto Electrician Platform",
  shortDescription:
    "Our POS and booking system in production: a website, online shop and admin dashboard for a Melbourne workshop.",
  visibility: "public",
  updated: "2026-12-29",
  featured: false,
  order: 22,
  category: ["E-commerce and Payments", "Booking and Reservation", "SaaS"],
  technologies: ["Next.js", "React", ".NET", "Azure", "SQL Server", "Stripe"],
  motif: "gateway",
  overview: [
    "Werribee Auto Electrician is a workshop and parts supplier in western Melbourne. Its platform runs on the POS and booking system we developed at Devizur as a software-as-a-service (SaaS) product.",
    "The business has three connected apps: a public website, an online shop and an admin dashboard.",
    "All three share one system, so bookings, orders and content stay in step. Customers can buy parts or book a service online, and staff manage everything from the dashboard.",
  ],
  organization: "Devizur",
  industry: "Automotive and retail",
  role: "Lead Software Engineer",
  teamContext: "Built with the remote development team that I lead.",
  status: "in production",
  businessProblem:
    "Service enquiries, quotes and parts stock were handled separately, so the workshop and the online side could fall out of step.",
  features: [
    "Public website with services and reviews",
    "Online shop with cart and checkout",
    "Service booking",
    "Booking and quote management",
    "Order and stock overview",
    "Content and catalogue management",
  ],
  coverCaption: "The public website, from Devizur's case study.",
  screenshots: [
    {
      src: "01-shop.jpg",
      alt: "Online shop with four dashcams, prices and Add to cart buttons",
      caption: "Online shop for parts and accessories.",
    },
    {
      src: "02-admin.jpg",
      alt: "Admin dashboard with a menu for products, pricing, bookings, orders and customers",
      caption: "Admin dashboard.",
    },
    {
      src: "03-booking-calendar.jpg",
      alt: "Monthly booking calendar with coloured entries and the names hidden",
      caption: "Booking calendar. Names are hidden.",
    },
  ],
  relatedProjects: ["pos-booking-management-system", "lssc-coaching"],
  links: [
    {
      label: "Live website",
      url: "https://www.werribeeautoelec.com.au/",
    },
    {
      label: "Devizur case study",
      url: "https://www.devizur.com/our-work/werribee-auto-electrician",
    },
  ],
};
