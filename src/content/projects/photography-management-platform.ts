import type { Project } from "@/types/content";

export const photography: Project = {
  slug: "photography-management-platform",
  title: "Photography Management Platform",
  shortDescription:
    "Takes a photography business from event booking through media review to the customer's gallery.",
  visibility: "public",
  updated: "2027-01-01",
  featured: true,
  order: 20,
  category: ["SaaS", "Enterprise Software"],
  technologies: ["Azure", "Vercel", "Azure DevOps", "Claude", "ChatGPT"],
  motif: "contact-sheet",
  overview: [
    "Photography businesses often run on a patchwork of calendars, shared drives and email. This platform brings the work into one place, from booking an event to delivering the finished photos.",
    "Staff are assigned to events, upload raw files, and pass them through editing and review. Customers then see the finished work in their own gallery.",
    "I lead the remote team that builds it at Devizur, and I own the design from domain model to production. Development focuses on agentic coding with Claude and ChatGPT.",
  ],
  organization: "Devizur",
  industry: "Photography and media",
  role: "Lead Software Engineer",
  teamContext: "Built with a remote development team that I lead.",
  status: "ongoing",
  features: [
    "Event and staff workflows",
    "Raw and edited media review",
    "Customer galleries",
    "Secure large-file storage",
  ],
  contributions: [
    "Owned design from domain model to production.",
    "Improved performance and media handling with caching, background jobs and secure cloud storage.",
    "Manage CI/CD and cloud releases on Azure and Vercel.",
    "Use agentic coding with Claude and ChatGPT as a main part of development.",
  ],
  leadership: [
    "Lead the remote development team.",
    "Plan sprints, review code and coach developers.",
  ],
  architecture: {
    description:
      "This diagram shows one common way to structure a system of this kind. It is not the production topology.",
    design: "photography-management-platform",
  },
  securityConsiderations: ["Secure cloud storage for customer media."],
  scalabilityConsiderations: [
    "Caching for frequently read data.",
    "Background jobs keep media work out of the request path.",
  ],
  relatedProjects: ["pos-booking-management-system", "lssc-coaching"],
  businessProblem:
    "One event can produce a very large set of files. They need to be stored securely, reviewed by several people and delivered to the right customer, while the application stays quick to use.",
  challenges: [
    {
      problem: "Large media files are slow to upload and process, and can hold up everything else.",
      solution:
        "Media work runs in background jobs, frequently read data is cached, and files are kept in secure cloud storage.",
    },
  ],
  coverImage: "/images/projects/photography-management-platform/01-sign-in.jpg",
  coverCaption: "The sign-in page for studio teams.",
  screenshots: [
    {
      src: "01-sign-in.jpg",
      alt: "Sign-in page with the heading Everything your studio runs on, in one workspace",
      caption: "Sign-in page for studio teams.",
    },
    {
      src: "02-studio-packages.jpg",
      alt: "Dark studio website listing one photography package with its price and contents",
      caption: "A studio's own website, where customers choose a package. Test data.",
    },
    {
      src: "03-payment.jpg",
      alt: "Payment page with event details, package contents and a card form",
      caption: "Customer portal: paying for a booking. Test data.",
    },
    {
      src: "04-website-overview.jpg",
      alt: "Website overview with page counts, editing tools and search readiness",
      caption: "Website tools for each studio. The address is hidden.",
    },
    {
      src: "05-package-items.jpg",
      alt: "Table of package items such as photographers, editors, edited photos and videos",
      caption: "Items a studio can include in its packages. Test data.",
    },
    {
      src: "06-platform-overview.jpg",
      alt: "Platform dashboard with tenant and user counts, monthly charts and subscriptions",
      caption: "Platform dashboard covering every studio. Test data.",
    },
    {
      src: "07-plans.jpg",
      alt: "Table of three subscription plans with price, staff, page and storage limits",
      caption: "Subscription plans and their limits. Test data.",
    },
    {
      src: "08-audit-log.jpg",
      alt: "Audit log listing the time, user, action and tenant, with email addresses hidden",
      caption: "Audit log of changes and requests. Email addresses are hidden.",
    },
    {
      src: "09-oauth-clients.jpg",
      alt: "List of two OAuth clients with identifiers and IP settings hidden",
      caption: "Applications allowed to sign in to the platform. Identifiers are hidden.",
    },
    {
      src: "10-landing-page.jpg",
      alt: "Full marketing home page with sample galleries, features and testimonials",
      caption: "The product's home page, top to bottom.",
      // Tall capture: show it whole instead of cropping it.
      device: "mobile",
    },
  ],
  links: [
    {
      label: "Devizur website",
      url: "https://www.devizur.com/",
    },
  ],
};
