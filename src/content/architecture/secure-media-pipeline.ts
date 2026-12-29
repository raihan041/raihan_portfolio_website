import type { ArchitectureDesign } from "@/types/content";

export const mediaPipeline: ArchitectureDesign = {
  slug: "secure-media-pipeline",
  title: "Secure Media Upload and Processing",
  basis: "proposed",
  visibility: "public",
  order: 60,
  summary:
    "Large uploads land in quarantine, are checked and processed in the background, and only then become viewable.",
  decisions: [
    {
      title: "Uploads are untrusted until checked",
      detail:
        "A new file cannot be viewed by anyone until its type and content have been verified.",
    },
    {
      title: "Processing can be repeated safely",
      detail:
        "Workers write to fixed output names, so a retry replaces a partial result and does not duplicate it.",
    },
  ],
  nodes: [
    {
      id: "browser",
      label: "Browser",
      kind: "client",
      col: 0,
      row: 1,
      description: "Uploads in chunks and resumes after a dropped connection.",
    },
    {
      id: "api",
      label: "Upload API",
      kind: "security",
      col: 1,
      row: 0,
      description:
        "Checks permission, size and type, then issues a short-lived upload link for one file.",
    },
    {
      id: "quarantine",
      label: "Quarantine storage",
      kind: "data",
      col: 1,
      row: 1,
      description: "Receives the file directly from the browser. Nothing here can be viewed.",
    },
    {
      id: "queue",
      label: "Job queue",
      kind: "worker",
      col: 2,
      row: 1,
      description: "Holds one job per completed upload and retries failures.",
    },
    {
      id: "scan",
      label: "Scan and verify",
      kind: "security",
      col: 3,
      row: 0,
      description:
        "Confirms the real file type and scans for malware. Failed files are deleted and reported.",
    },
    {
      id: "process",
      label: "Media processing",
      kind: "worker",
      col: 3,
      row: 1,
      description:
        "Creates previews and thumbnails from verified files and removes sensitive metadata.",
    },
    {
      id: "media",
      label: "Private media",
      kind: "data",
      col: 4,
      row: 1,
      description: "Holds approved originals and previews.",
    },
    {
      id: "cdn",
      label: "Signed delivery",
      kind: "external",
      col: 4,
      row: 2,
      description: "Serves media through links that expire.",
    },
  ],
  edges: [
    { from: "browser", to: "api", label: "request link" },
    { from: "browser", to: "quarantine", label: "upload" },
    { from: "quarantine", to: "queue" },
    { from: "queue", to: "scan" },
    { from: "scan", to: "process" },
    { from: "process", to: "media" },
    { from: "media", to: "cdn" },
  ],
};
