import type { Project } from "@/types/content";

export const funlab: Project = {
  slug: "funlab-booking-platform",
  title: "Funlab Booking Platform",
  shortDescription:
    "Availability and reservation rules for an Australian entertainment venue booking platform.",
  visibility: "public",
  updated: "2026-12-30",
  featured: true,
  order: 50,
  category: ["Booking and Reservation", "Enterprise Software"],
  technologies: ["Next.js", "React", "ASP.NET Core", "Azure", "Cosmos DB", "Salesforce", "Stripe"],
  motif: "venue",
  overview: [
    "Funlab runs entertainment venues, including Holey Moley mini golf, Strike bowling, Archie Brothers arcades and Hijinx Hotel challenge rooms. It has eight brands and more than 80 locations, mostly in Australia, with others in New Zealand and the USA.",
    "Guests book online in a few steps. They choose a venue, pick one or more activities, select an available time, add food and drinks, and check out with one total.",
    "I worked on its venue booking platform as a senior engineer at Devizur (Byte71 Solutions). My focus was availability, reservation rules and integrations, along with releases on Azure.",
  ],
  organization: "Funlab, through Devizur (Byte71 Solutions)",
  industry: "Entertainment and hospitality",
  role: "Senior Software Engineer",
  teamContext: "Delivered with cross-functional developers.",
  startDate: "2024-10",
  endDate: "2026-03",
  contributions: [
    "Developed availability, reservation-rule and integration features.",
    "Developed and deployed on Azure.",
  ],
  challenges: [
    {
      problem: "Entertainment venues have complex availability and reservation rules.",
      solution:
        "The rules were modelled as clear, maintainable domain logic and database structures.",
    },
  ],
  relatedProjects: ["pos-booking-management-system", "werribee-auto-electrician"],
  businessProblem:
    "Each kind of activity is booked differently. A bowling lane, a golf tee time and a party room have their own capacity, duration and opening hours, yet guests expect one simple answer: is it free at the time I want?",
  features: [
    "Venue search by location and distance",
    "Several activities in one booking",
    "Prices by age group",
    "Available times by date",
    "Food and drink add-ons",
    "Running total with the booking fee",
    "Integrations with other systems",
  ],
  systemFacts: {
    source: {
      label: "Funlab",
      url: "https://fun-lab.com/",
    },
    items: [
      {
        value: "80+",
        label: "locations",
      },
      {
        value: "8",
        label: "brands",
      },
      {
        value: "2,500+",
        label: "employees",
      },
    ],
  },
  coverCaption: "Choosing a date and time in the Holey Moley booking flow, December 2026.",
  links: [
    { label: "Holey Moley website", url: "https://holeymoley.com.au/" },
    { label: "Funlab website", url: "https://fun-lab.com/" },
  ],
  screenshots: [
    {
      src: "01-location.jpg",
      alt: "Location step listing Melbourne venues with their distance, brands and activities",
      caption: "Step 1: choose a venue. Results show the distance and what each venue offers.",
    },
    {
      src: "02-activities.jpg",
      alt: "Activities step with 18 holes of mini golf and an escape room selected",
      caption:
        "Choose activities. Each has its own duration, price and age rule, and one booking can combine several.",
    },
    {
      src: "03-date-and-time.jpg",
      alt: "Calendar beside a list of available afternoon times at Crown Melbourne",
      caption: "Pick a time. Only times that are free for the booking are offered.",
    },
    {
      src: "04-food-and-summary.jpg",
      alt: "Food and drink options beside a booking summary with activities, fee and total",
      caption: "Add food and drinks. The summary keeps the running total and booking fee.",
    },
    {
      src: "05-holey-moley.jpg",
      alt: "Holey Moley website home page with a Book now button",
      caption: "Holey Moley, mini golf.",
    },
    {
      src: "06-strike.jpg",
      alt: "Strike website home page with a Book now button",
      caption: "Strike, bowling.",
    },
    {
      src: "07-archie-brothers.jpg",
      alt: "Archie Brothers website home page with a Book now button",
      caption: "Archie Brothers, arcade games.",
    },
    {
      src: "08-hijinx-hotel.jpg",
      alt: "Hijinx Hotel website home page with a Book now button",
      caption: "Hijinx Hotel, challenge rooms.",
    },
  ],
  coverImage: "/images/projects/funlab-booking-platform/03-date-and-time.jpg",
};
