/**
 * Concentric coded rings, after the iris codes in Soud's thesis. Serves as the
 * site mark and as the portrait until a photograph is added.
 */
const bit = (ring: number, index: number) => {
  const value = Math.sin(ring * 127.1 + index * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

function arc(radius: number, from: number, to: number) {
  const point = (angle: number) => {
    const radians = (angle - 90) * (Math.PI / 180);
    return `${(200 + radius * Math.cos(radians)).toFixed(1)} ${(200 + radius * Math.sin(radians)).toFixed(1)}`;
  };
  return `M${point(from)}A${radius} ${radius} 0 0 1 ${point(to)}`;
}

export function IrisPortrait({ initials, className }: { initials: string; className?: string }) {
  const segments = 48;
  const step = 360 / segments;
  const rings = Array.from({ length: 8 }, (_, ring) => {
    const paths = { on: "", accent: "" };
    for (let index = 0; index < segments; index += 1) {
      const value = bit(ring + 1, index);
      const path = arc(84 + ring * 14, index * step + 0.9, (index + 1) * step - 0.9);
      if (value > 0.9) paths.accent += path;
      else if (value > 0.45) paths.on += path;
    }
    return paths;
  });
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {rings.map((paths, ring) => (
        <g key={ring} fill="none" strokeWidth="8">
          <circle cx="200" cy="200" r={84 + ring * 14} className="stroke-surface-2" />
          <path d={paths.on} className="stroke-primary" opacity={0.95 - ring * 0.09} />
          <path d={paths.accent} className="stroke-accent" />
        </g>
      ))}
      <circle cx="200" cy="200" r="66" className="fill-background" />
      <text
        x="200"
        y="201"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-foreground text-[52px] font-semibold tracking-tight"
      >
        {initials}
      </text>
    </svg>
  );
}

export function SiteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <circle
        cx="16"
        cy="16"
        r="13"
        strokeWidth="3.5"
        strokeDasharray="17 4 9 4 24 4 15 4.7"
        className="stroke-primary"
      />
      <circle
        cx="16"
        cy="16"
        r="7.25"
        strokeWidth="3.5"
        strokeDasharray="12 4 20 9.5"
        className="stroke-accent"
      />
      <circle cx="16" cy="16" r="2.25" className="fill-foreground" />
    </svg>
  );
}
