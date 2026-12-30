import type { ResearchEntry } from "@/types/content";

/**
 * To show the poster, save it as public/images/research/iris-recognition/poster.jpg
 * (or .png, .webp). For a PDF, put it in public/papers/ and set `pdf`.
 */
export const irisRecognition: ResearchEntry = {
  slug: "iris-recognition",
  title: "Iris recognition using Hamming Distance and Support Vector Machine",
  seoTitle: "Iris recognition thesis, BUET",
  visibility: "public",
  updated: "2026-12-29",
  area: "Biometrics and pattern recognition",
  publicationStatus: "Undergraduate thesis",
  authors: ["Soud Al Raihan"],
  institution: "Bangladesh University of Engineering and Technology (BUET)",
  date: "2015",
  summary:
    "My undergraduate thesis on identifying people by the pattern of the iris, using two techniques: Hamming distance and a support vector machine.",
  abstract:
    "The iris has a detailed texture that differs from person to person, which makes it useful for identification. My thesis worked on recognising people from that texture using two techniques: Hamming distance, which compares binary codes, and a support vector machine, which learns to separate classes.",
  // General background on the field. Replace with specifics from the thesis:
  // dataset, features, results.
  sections: [
    {
      title: "How iris recognition works",
      body: "A typical system finds the iris in an image of the eye, unwraps the ring into a fixed-size strip so that pupil size does not matter, and then turns the texture into features that can be compared.",
    },
    {
      title: "Hamming distance",
      body: "When the texture is stored as a string of bits, the Hamming distance is the share of bits that differ between two codes. Two images of the same eye give a low distance, and different eyes give a higher one.",
    },
    {
      title: "Support vector machine",
      body: "A support vector machine treats recognition as classification. It learns the boundary that best separates the training examples, then uses that boundary to label a new sample.",
    },
  ],
};
