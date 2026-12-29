import type { ArchitectureDesign } from "@/types/content";

export const photographyPlatform: ArchitectureDesign = {
  slug: "photography-management-platform",
  title: "Photography Management Platform",
  basis: "illustrative",
  visibility: "public",
  order: 20,
  summary:
    "Studio staff manage events and review media, customers see finished galleries, and large files stay out of the application servers.",
  decisions: [
    {
      title: "Files bypass the API",
      detail:
        "The API issues short-lived upload links. Media goes straight to storage, so large files do not tie up web servers.",
    },
    {
      title: "Raw and published media are separate",
      detail:
        "Customers can only reach approved, edited files. Raw captures stay in a private area.",
    },
  ],
  nodes: [
    {
      id: "studio",
      label: "Studio workspace",
      kind: "client",
      col: 0,
      row: 0,
      description: "Staff schedule events, assign photographers and review raw and edited media.",
    },
    {
      id: "gallery",
      label: "Customer gallery",
      kind: "client",
      col: 0,
      row: 2,
      description: "Customers view the media that has been approved for them.",
    },
    {
      id: "api",
      label: "Application API",
      kind: "service",
      col: 1,
      row: 1,
      description: "Applies roles and permissions and coordinates events, staff and media review.",
    },
    {
      id: "events",
      label: "Events and staff",
      kind: "service",
      col: 2,
      row: 0,
      description: "Tracks each event from booking to delivery, including who is assigned.",
    },
    {
      id: "media",
      label: "Media review",
      kind: "service",
      col: 2,
      row: 1,
      description:
        "Moves files from raw to edited to approved, and issues short-lived access links.",
    },
    {
      id: "jobs",
      label: "Background jobs",
      kind: "worker",
      col: 2,
      row: 2,
      description: "Creates previews and thumbnails after upload, away from the request path.",
    },
    {
      id: "db",
      label: "Relational database",
      kind: "data",
      col: 3,
      row: 0,
      description:
        "Stores events, assignments, review states and file metadata. It does not store the files.",
    },
    {
      id: "blob",
      label: "Private object storage",
      kind: "data",
      col: 3,
      row: 1,
      description: "Stores large originals and generated previews. Nothing is publicly listable.",
    },
  ],
  edges: [
    { from: "studio", to: "api" },
    { from: "gallery", to: "api" },
    { from: "api", to: "events" },
    { from: "api", to: "media" },
    { from: "media", to: "jobs", dashed: true },
    { from: "events", to: "db" },
    { from: "media", to: "blob" },
    { from: "jobs", to: "blob", label: "previews" },
  ],
};
