import type { Project } from "@/types/content";

export const designer: Project = {
  slug: "designer-collaboration-platform",
  title: "Designer Collaboration Platform",
  shortDescription: "Connects designers with each other for assistance and recruitment.",
  visibility: "public",
  updated: "2026-12-30",
  featured: false,
  order: 90,
  category: ["SaaS", "Cloud Infrastructure"],
  technologies: [
    "Node.js",
    "React",
    "GraphQL",
    "DynamoDB",
    "AWS",
    "Algolia",
    "CircleCI",
    "Docker",
    "Kubernetes",
  ],
  motif: "network",
  overview: [
    "Designed.org is a US nonprofit that supports designers through education and mentoring. Its platform connects designers so they can help each other, and supports recruitment.",
    "Designers can browse volunteer mentors, filter them by topic, country and language, open a profile and send a mentoring request. Mentoring is free.",
    "I worked on it remotely as a full-stack engineer. I implemented the admin website, built features with React, Node.js and GraphQL APIs on AWS, used DynamoDB, worked with Algolia search, and supported the delivery pipelines.",
  ],
  organization: "Designed.org",
  industry: "Design and recruitment",
  role: "Software Engineer",
  contributions: [
    "Implemented the admin website.",
    "Developed full-stack features with GraphQL APIs on AWS.",
    "Worked with Algolia search.",
    "Supported delivery pipelines with CircleCI, Docker and Kubernetes.",
  ],
  businessProblem:
    "A network like this depends on people finding each other. Search and profile data have to stay fast and useful as the community grows.",
  features: [
    "Connecting designers for assistance",
    "Mentor search with filters",
    "Mentor profiles and mentoring requests",
    "Group sessions",
    "Recruitment",
    "Search with Algolia",
  ],
  systemFacts: {
    source: { label: "Designed.org", url: "https://designed.org/" },
    items: [{ value: "2,017", label: "mentors listed in December 2026" }],
  },
  coverImage: "/images/projects/designer-collaboration-platform/01-home.jpg",
  coverCaption: "The Designed.org home page, December 2026.",
  screenshots: [
    {
      src: "01-home.jpg",
      alt: "Designed.org home page with the heading Designers, lets learn and grow together",
      caption: "The public home page.",
    },
    {
      src: "02-mentors.jpg",
      alt: "Mentor list with a search box, filters for topic, country and language, and mentor cards",
      caption: "Finding a mentor by topic, country or language. Personal details are blurred.",
    },
    {
      src: "03-mentor-profile.jpg",
      alt: "Mentor profile with location, language, availability and a panel explaining how mentoring works",
      caption: "A mentor profile and how to send a request. Personal details are blurred.",
    },
  ],
  links: [
    {
      label: "Designed.org website",
      url: "https://designed.org/",
    },
  ],
};
