import { Code, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { buttonVariants } from "./button";

export function ResumeButton({
  variant = "outline",
  className,
}: {
  variant?: "primary" | "outline";
  className?: string;
}) {
  return (
    <a href={profile.resumePath} download className={cn(buttonVariants({ variant }), className)}>
      <Download aria-hidden="true" />
      Download resume
    </a>
  );
}

export function SocialLinks({ className }: { className?: string }) {
  const links = [
    { label: "LinkedIn", url: profile.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", url: profile.github, Icon: GitHubIcon },
    { label: "LeetCode", url: profile.leetcode, Icon: Code },
  ].filter((link) => link.url);
  return (
    <ul className={cn("flex flex-wrap gap-1", className)}>
      {links.map(({ label, url, Icon }) => (
        <li key={label}>
          <a
            href={url}
            target="_blank"
            rel="me noopener noreferrer"
            className={cn(buttonVariants({ variant: "ghost" }), "px-3")}
          >
            <Icon aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
