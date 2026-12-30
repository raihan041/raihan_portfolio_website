import type { Project } from "@/types/content";

export const strata: Project = {
  slug: "strata-management-system",
  title: "Strata Management System",
  shortDescription:
    "Strataspot, a management system for Australian property communities, with multi-level permissions.",
  visibility: "public",
  updated: "2026-12-29",
  featured: false,
  order: 130,
  category: ["Enterprise Software", "SaaS"],
  technologies: [],
  motif: "floors",
  overview: [
    "In a strata property, such as an apartment block, people own their own homes and share responsibility for common areas like lifts, gardens and parking. Strataspot is an application that helps Australian strata communities manage that shared side.",
    "Residents can report a fault to the building manager, book shared facilities, and post notices or items for sale. Managers follow requests from a dashboard.",
    "I joined at the start and designed and built the backend, along with the permission model and some of the frontend.",
  ],
  organization: "Astha IT Research & Consultancy Ltd.",
  industry: "Property management",
  role: "Junior Software Engineer",
  contributions: [
    "Designed and built the backend from the start of the project.",
    "Implemented multi-level permission workflows.",
    "Built supporting frontend features.",
  ],
  securityConsiderations: ["Multi-level permissions control what each user can see and do."],
  businessProblem:
    "Several kinds of people use the same system, and they should not all see or change the same things. Access had to be decided at more than one level.",
  features: [
    "Fault reports and maintenance requests",
    "Request status tracking",
    "Booking of building facilities",
    "Noticeboard and neighbourhood sales",
    "Dashboard and email log",
    "Multi-level permissions",
  ],
  challenges: [
    {
      problem: "People in a strata community have different levels of responsibility.",
      solution:
        "I implemented multi-level permission workflows in the backend, with frontend features to support them.",
    },
  ],
  coverImage: "/images/projects/strata-management-system/01-home.jpg",
  coverCaption: "An earlier version of the Strataspot website. The site is now being rebuilt.",
  screenshots: [
    {
      src: "01-home.jpg",
      alt: "Strataspot home page with labels for selling locally, booking facilities and reporting faults",
      caption: "An earlier Strataspot home page.",
    },
    {
      src: "02-dashboards.jpg",
      alt: "Strataspot dashboard, request status and email log screens on a phone, tablet and laptops",
      caption: "The dashboard, request status and email log. Account names are blurred.",
    },
    {
      src: "03-overview.jpg",
      alt: "Illustration of buildings on a map connected to a Strataspot cloud",
      caption: "Illustration: several buildings connected to one online service.",
    },
    {
      src: "04-building.jpg",
      alt: "Multi-storey building with balconies above a paved courtyard with trees and seating",
      caption: "A photo of a building with shared outdoor space. It does not show the software.",
    },
  ],
  links: [
    {
      label: "Strataspot website",
      url: "https://www.strataspot.com.au/",
    },
  ],
};
