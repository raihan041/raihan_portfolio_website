import type { Certification } from "@/types/content";

/** See CONTENT_GUIDE.md for the optional fields. */
export const certifications: Certification[] = [
  {
    name: "AI-Powered Software Engineering: Master Claude Code, CI/CD Automation & Agent Workflow",
    issuer: "Ostad",
    status: "earned",
    visibility: "public",
    credentialId: "C48700",
    description:
      "Certificate of completion for a course on Claude Code, CI/CD automation and agent workflows.",
    certificateFile: "/images/certifications/ai-powered-software-engineering.jpg",
  },
  {
    name: "Certificate of Completion in Java Spring Boot",
    issuer: "TA SSSR, Ecorys",
    status: "earned",
    visibility: "public",
    awardDate: "2024-06",
    description:
      "Dated 1 June 2024. Issued through TA SSSR, the Technical Assistance to Support Social Security Reform programme in Bangladesh, which is run by Ecorys and funded by the European Union.",
    // Save the certificate in public/images/certifications/ and uncomment:
    // certificateFile: "/images/certifications/java-spring-boot.jpg",
  },
];
