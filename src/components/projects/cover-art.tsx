import type { CoverMotif } from "@/types/content";

/**
 * Abstract covers for projects without a cover image. Each draws the subject of
 * the project, never a mock interface, so it cannot pass for a screenshot.
 */
const range = (count: number) => Array.from({ length: count }, (_, index) => index);

const quiet = "fill-surface-2";
const line = "stroke-border-strong";
const blue = "fill-primary";
const teal = "fill-accent";

function Slots() {
  const bars = [
    [0, 0, 2, quiet],
    [0, 3, 1, blue],
    [0, 5, 2, quiet],
    [1, 1, 2, quiet],
    [1, 4, 1, teal],
    [1, 6, 1, quiet],
    [2, 0, 1, quiet],
    [2, 2, 3, blue],
    [2, 6, 1, quiet],
    [3, 1, 1, quiet],
    [3, 3, 2, quiet],
    [3, 5, 2, blue],
  ] as const;
  return (
    <>
      {range(8).map((i) => (
        <path key={i} d={`M${44 + i * 56} 40V260`} className={line} opacity=".35" />
      ))}
      {bars.map(([row, col, span, fill]) => (
        <rect
          key={`${row}-${col}`}
          x={47 + col * 56}
          y={50 + row * 52}
          width={span * 56 - 6}
          height="40"
          rx="5"
          className={fill}
        />
      ))}
    </>
  );
}

function ContactSheet() {
  return range(15).map((i) => {
    const x = 60 + (i % 5) * 74;
    const y = 44 + Math.floor(i / 5) * 74;
    const picked = [2, 6, 13].includes(i);
    return (
      <g key={i}>
        <rect x={x} y={y} width="64" height="64" rx="4" className={quiet} />
        <circle
          cx={x + 32 + ((i * 7) % 14) - 7}
          cy={y + 34}
          r={12 + ((i * 5) % 9)}
          className={picked ? blue : "fill-border-strong"}
          opacity={picked ? 1 : 0.45}
        />
        {picked && (
          <rect
            x={x - 3}
            y={y - 3}
            width="70"
            height="70"
            rx="6"
            fill="none"
            strokeWidth="2.5"
            className="stroke-accent"
          />
        )}
      </g>
    );
  });
}

function Venue() {
  return (
    <>
      {range(6).map((i) => (
        <g key={i}>
          <rect x={52 + i * 64} y="40" width="52" height="220" rx="6" className={quiet} />
          <circle
            cx={78 + i * 64}
            cy={228 - ((i * 47) % 130)}
            r="13"
            className={i % 3 === 1 ? teal : blue}
          />
          {[0, 1, 2].map((pin) => (
            <circle
              key={pin}
              cx={66 + i * 64 + pin * 12}
              cy="58"
              r="3.5"
              className="fill-border-strong"
            />
          ))}
        </g>
      ))}
    </>
  );
}

function Ledger() {
  return (
    <>
      <path d="M252 40V260M348 40V260" className={line} opacity=".6" />
      {range(7).map((i) => (
        <g key={i}>
          <path d={`M52 ${68 + i * 26}H428`} className={line} opacity=".3" />
          <rect
            x="52"
            y={50 + i * 26}
            width={96 + ((i * 53) % 84)}
            height="8"
            rx="2"
            className={quiet}
          />
          {i % 2 === 0 ? (
            <rect
              x={338 - 38 - ((i * 9) % 36)}
              y={50 + i * 26}
              width={38 + ((i * 9) % 36)}
              height="8"
              rx="2"
              className={blue}
            />
          ) : (
            <rect
              x={428 - 34 - ((i * 13) % 34)}
              y={50 + i * 26}
              width={34 + ((i * 13) % 34)}
              height="8"
              rx="2"
              className={teal}
            />
          )}
        </g>
      ))}
      <path
        d="M262 248H338M262 254H338M358 248H428M358 254H428"
        strokeWidth="1.5"
        className="stroke-foreground"
      />
    </>
  );
}

function Receipt() {
  return (
    <>
      <rect x="172" y="28" width="136" height="260" rx="18" className={quiet} />
      <path
        d="M190 60H290V236L280 228L270 236L260 228L250 236L240 228L230 236L220 228L210 236L200 228L190 236Z"
        className="fill-background"
      />
      {range(4).map((i) => (
        <rect
          key={i}
          x="202"
          y={78 + i * 18}
          width={i === 3 ? 34 : 50 + ((i * 11) % 24)}
          height="6"
          rx="2"
          className="fill-border-strong"
          opacity=".6"
        />
      ))}
      <circle cx="240" cy="184" r="19" className={teal} />
      <path
        d="M231 184l6 7 12-14"
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        className="stroke-background"
      />
    </>
  );
}

function Payslips() {
  return range(5).map((i) => (
    <g key={i} transform={`translate(${70 + i * 46} ${36 + i * 24})`}>
      <rect
        width="156"
        height="112"
        rx="7"
        className={i === 4 ? "fill-primary" : "fill-surface-2 stroke-border-strong"}
        strokeOpacity=".5"
      />
      {i === 4 && (
        <g className="fill-white">
          <rect x="16" y="18" width="62" height="7" rx="2" />
          <rect x="16" y="38" width="94" height="5" rx="2" opacity=".55" />
          <rect x="16" y="52" width="78" height="5" rx="2" opacity=".55" />
          <rect x="94" y="84" width="46" height="9" rx="2" />
        </g>
      )}
    </g>
  ));
}

function Accrual() {
  return range(12).map((i) => (
    <g key={i}>
      <rect
        x={54 + i * 31.5}
        y={246 - 14 * (i + 1)}
        width="24"
        height={14 * (i + 1)}
        rx="3"
        className={quiet}
      />
      <rect
        x={54 + i * 31.5}
        y={246 - 14 * (i + 1)}
        width="24"
        height="11"
        rx="3"
        className={i === 11 ? teal : blue}
      />
    </g>
  ));
}

function House() {
  return (
    <>
      <path d="M96 150L176 84L256 150V244H96Z" className={quiet} />
      <path
        d="M84 158L176 80L268 158"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
      <rect x="158" y="190" width="36" height="54" rx="3" className={teal} />
      {range(8).map((i) => (
        <rect
          key={i}
          x="306"
          y={66 + i * 23}
          width={98 - i * 11}
          height="9"
          rx="2"
          className={i < 3 ? blue : "fill-border-strong"}
          opacity={i < 3 ? 1 : 0.5}
        />
      ))}
    </>
  );
}

function Network() {
  const points = [
    [110, 90],
    [200, 58],
    [312, 84],
    [386, 160],
    [310, 232],
    [190, 240],
    [96, 188],
    [238, 150],
  ] as const;
  return (
    <>
      {points.slice(0, 7).map(([x, y], i) => (
        <path
          key={i}
          d={`M238 150L${x} ${y}L${points[(i + 1) % 7]!.join(" ")}`}
          fill="none"
          className={line}
          opacity=".5"
        />
      ))}
      {points.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === 7 ? 28 : 15}
          className={i === 7 ? blue : i % 3 === 1 ? teal : "fill-border-strong"}
        />
      ))}
    </>
  );
}

function Gateway() {
  return (
    <>
      {[96, 240, 384].map((x, i) => (
        <g key={x}>
          <rect
            x={x - 34}
            y="36"
            width="68"
            height="30"
            rx="6"
            className={i === 1 ? blue : quiet}
          />
          <path d={`M${x} 66V266`} strokeDasharray="4 6" className={line} opacity=".7" />
        </g>
      ))}
      <g
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      >
        <path d="M100 104H232M223 96L232 104L223 112" />
        <path d="M244 142H376M367 134L376 142L367 150" />
      </g>
      <g
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-accent"
      >
        <path d="M380 186H248M257 178L248 186L257 194" />
        <path d="M236 224H104M113 216L104 224L113 232" />
      </g>
    </>
  );
}

function Cash() {
  return (
    <>
      <g fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 116A98 98 0 0 1 328 110M331 84L329 111L302 109" className="stroke-primary" />
        <path d="M330 184A98 98 0 0 1 152 190M149 216L151 189L178 191" className="stroke-accent" />
      </g>
      <rect x="184" y="118" width="112" height="64" rx="7" className={quiet} />
      <circle cx="240" cy="150" r="15" className="fill-border-strong" />
      <circle cx="202" cy="150" r="4" className="fill-border-strong" />
      <circle cx="278" cy="150" r="4" className="fill-border-strong" />
    </>
  );
}

function FormGrid() {
  return range(6).map((row) => (
    <g key={row}>
      <rect
        x="60"
        y={46 + row * 36}
        width={92 + ((row * 37) % 50)}
        height="9"
        rx="2"
        className="fill-border-strong"
        opacity=".55"
      />
      {range(5).map((col) => {
        const mark = (row * 3 + col * 5) % 7;
        return (
          <rect
            key={col}
            x={236 + col * 40}
            y={38 + row * 36}
            width="26"
            height="26"
            rx="5"
            className={mark === 0 ? teal : mark < 3 ? blue : quiet}
          />
        );
      })}
    </g>
  ));
}

function Floors() {
  return range(5).map((floor) => (
    <g key={floor}>
      {range(5 - Math.floor(floor / 2)).map((unit) => {
        const key = floor * 5 + unit;
        return (
          <rect
            key={unit}
            x={72 + unit * 68}
            y={220 - floor * 44}
            width="60"
            height="36"
            rx="4"
            className={key % 6 === 2 ? teal : key % 5 === 1 ? blue : quiet}
          />
        );
      })}
    </g>
  ));
}

const motifs: Record<CoverMotif, () => React.ReactNode> = {
  slots: Slots,
  "contact-sheet": ContactSheet,
  venue: Venue,
  ledger: Ledger,
  receipt: Receipt,
  payslips: Payslips,
  accrual: Accrual,
  house: House,
  network: Network,
  gateway: Gateway,
  cash: Cash,
  form: FormGrid,
  floors: Floors,
};

export function CoverArt({
  motif,
  fit = "cover",
  className,
}: {
  motif: CoverMotif;
  fit?: "cover" | "contain";
  className?: string;
}) {
  const Motif = motifs[motif];
  return (
    <svg
      viewBox="0 0 480 300"
      preserveAspectRatio={fit === "cover" ? "xMidYMid slice" : "xMidYMid meet"}
      aria-hidden="true"
      className={className}
    >
      <Motif />
    </svg>
  );
}
