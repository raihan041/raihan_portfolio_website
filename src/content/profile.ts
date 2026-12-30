import type { Profile } from "@/types/content";

/**
 * To add a photograph, save it as public/images/profile/profile.jpg (or .png,
 * .webp, .avif). It is picked up on the next build.
 */
export const profile: Profile = {
  name: "Soud Al Raihan",
  initials: "SR",
  title: "Senior Software Engineer & Technical Lead",
  headline: "I design and build scalable software systems that solve complex business problems.",
  summary:
    "I am a full-stack software engineer with 10+ years of experience building enterprise software. For more than five of them I worked for the Government of Bangladesh as an IT consultant on iBAS++, the national budget and accounting system. Today I lead a remote team at Devizur, an Australian technology company, building booking, point-of-sale and photography platforms.",
  about: [
    "I am a full-stack software engineer and technical lead based in Dhaka. Most of my career has gone into systems where the rules are complicated and mistakes are expensive: government payroll and pensions, tax payments, venue bookings and point of sale.",
    "For more than five years I worked for the Government of Bangladesh as an IT consultant at the Ministry of Finance, under a World Bank-supported programme. I built modules for iBAS++ covering payroll for government employees and the Bangladesh Army, Navy and Air Force, provident funds, pensions and loans. I also built the government house loan platform and the Automated Challan System mobile app that citizens use to pay taxes and fees.",
    "Since October 2024 I have worked at Devizur (Byte71 Solutions), a Melbourne technology company. I started on Funlab's venue booking platform and now lead a remote team, owning design from domain model to production. Earlier roles covered a US designer platform, retail payment machines, clinical-trial software and a strata management system.",
    "I choose the stack to suit the problem. I work mainly in C# and .NET with React and Next.js, over PostgreSQL, Oracle and SQL Server, and deploy to Azure and Vercel.",
  ],
  location: "Dhaka, Bangladesh",
  email: "soudalraihan@gmail.com",
  resumePath: "/resume/soud-al-raihan-resume.pdf",
  linkedin: "https://www.linkedin.com/in/anik023",
  github: "https://github.com/raihan041",
  leetcode: "https://leetcode.com/u/optimistic_stranger/",
  education: [
    {
      degree: "B.Sc. in Computer Science and Engineering",
      institution: "Bangladesh University of Engineering and Technology (BUET)",
      shortInstitution: "BUET",
      year: "2015",
      thesis: "Iris recognition using Hamming Distance and Support Vector Machine",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Notre Dame College",
      shortInstitution: "Notre Dame College",
      year: "2009",
    },
  ],
  interests: [
    {
      title: "Running",
      detail:
        "I have taken part in many marathon events, over 7.5 km, 10 km and 15 km. The most recent was the Bangladesh International Marathon.",
    },
    {
      title: "Sports and games",
      detail: "I play cricket, football, table tennis and chess.",
    },
    {
      title: "Films, podcasts and discussion",
      detail: "I enjoy watching films, listening to podcasts and a good discussion.",
    },
    {
      title: "Travel",
      detail: "I like travelling and seeing new places.",
    },
  ],
  glance: [
    { label: "Now", value: "Lead Software Engineer, Devizur" },
    { label: "Experience", value: "10+ years, full stack" },
    { label: "Government work", value: "5+ years, Ministry of Finance, Bangladesh" },
    { label: "Clients in", value: "Australia, USA and Bangladesh" },
    { label: "Degree", value: "B.Sc. in CSE, BUET" },
  ],
};

/** Text on the Contact page. The first topic is selected at the start. */
export const contact = {
  title: "Let's talk",
  intro: "Email me about a role, a project or an architecture question.",
  timeZone: "UTC+6",
  topics: ["A role", "A project", "An architecture question"],
};
