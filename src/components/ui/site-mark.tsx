import { logo } from "@/lib/logo";

export function SiteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <rect width="32" height="32" rx="7.5" className="fill-logo-tile" />
      <g strokeWidth={logo.strokeWidth}>
        <path d={logo.top} stroke={logo.topColor} />
        <path d={logo.bottom} stroke={logo.bottomColor} />
      </g>
    </svg>
  );
}
