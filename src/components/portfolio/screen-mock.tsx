"use client";

/* ------------------------------------------------------------------ */
/*  Inline SVG screen mockups — stand-ins for real app screenshots,    */
/*  drawn per project type so the phone / laptop frames feel real.     */
/* ------------------------------------------------------------------ */

export type ScreenType = "dashboard" | "chat" | "store" | "menu" | "mobile" | "field";

function Frame({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="250" fill={bg} />
      {children}
    </svg>
  );
}

export function ScreenMock({ type, accent = "#3b82f6" }: { type: ScreenType; accent?: string }) {
  switch (type) {
    case "dashboard":
      return (
        <Frame bg="#0b1220">
          <rect x="0" y="0" width="400" height="26" fill="#101a2e" />
          <circle cx="16" cy="13" r="4" fill="#ef4444" />
          <circle cx="30" cy="13" r="4" fill="#eab308" />
          <circle cx="44" cy="13" r="4" fill="#22c55e" />
          <rect x="14" y="42" width="80" height="8" rx="4" fill="#1f2c48" />
          <rect x="14" y="58" width="52" height="6" rx="3" fill="#16213a" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={16 + i * 94} y="78" width="86" height="46" rx="8" fill="#111c33" />
          ))}
          {[28, 44, 36, 58, 50, 66, 40, 72, 58, 80, 64, 90].map((h, i) => (
            <rect
              key={i}
              x={22 + i * 31}
              y={216 - h}
              width="18"
              height={h}
              rx="4"
              fill={i % 3 === 0 ? accent : "#1f2c48"}
            />
          ))}
          <path
            d={`M20 ${170 - 30} ${[60, 100, 140, 180, 220, 260, 300, 340]
              .map((x, i) => `L${x} ${150 - ((i * 13) % 45)}`)
              .join(" ")}`}
            stroke={accent}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </Frame>
      );
    case "chat":
      return (
        <Frame bg="#0d0a1a">
          <rect x="0" y="0" width="400" height="30" fill="#160f2b" />
          <circle cx="20" cy="15" r="7" fill={accent} />
          <rect x="34" y="11" width="90" height="7" rx="3.5" fill="#2a2150" />
          {[36, 66, 96].map((y, i) => (
            <g key={i}>
              <rect
                x="18"
                y={y}
                width={210 - i * 28}
                height="22"
                rx="11"
                fill={i === 1 ? accent : "#221a44"}
                opacity={i === 1 ? 0.85 : 1}
              />
              <rect x="28" y={y + 8} width={190 - i * 28} height="6" rx="3" fill="#e9e4ff" opacity={0.55} />
            </g>
          ))}
          <rect x="18" y="196" width="330" height="30" rx="15" fill="#1c1436" />
          <circle cx="336" cy="211" r="11" fill={accent} />
          <path d="M332 211h8m-3.5-3.5 3.5 3.5-3.5 3.5" stroke="#fff" strokeWidth="1.6" fill="none" />
        </Frame>
      );
    case "store":
      return (
        <Frame bg="#081516">
          <rect x="0" y="0" width="400" height="26" fill="#0c2224" />
          <rect x="16" y="9" width="60" height="8" rx="4" fill="#134e4a" />
          <rect x="330" y="6" width="54" height="14" rx="7" fill="#2dd4bf" opacity="0.9" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <g key={`${r}-${c}`}>
                <rect x={18 + c * 94} y={40 + r * 68} width="86" height="58" rx="8" fill="#0f2c2e" />
                <rect
                  x={18 + c * 94}
                  y={40 + r * 68}
                  width="86"
                  height="34"
                  rx="8"
                  fill={r % 2 === c % 2 ? "#134e4a" : "#164e42"}
                />
                <rect x={24 + c * 94} y={80 + r * 68} width="52" height="6" rx="3" fill="#99f6e4" opacity="0.7" />
                <rect x={24 + c * 94} y={90 + r * 68} width="30" height="5" rx="2.5" fill="#2dd4bf" opacity="0.8" />
              </g>
            )),
          )}
        </Frame>
      );
    case "menu":
      return (
        <Frame bg="#170d09">
          <rect x="24" y="24" width="120" height="14" rx="7" fill="#9f1239" opacity="0.85" />
          <rect x="24" y="46" width="80" height="8" rx="4" fill="#571526" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <circle cx="46" cy={92 + i * 30} r="12" fill={i % 2 ? "#7c2d12" : "#9f1239"} />
              <rect x="70" y={86 + i * 30} width={150 - (i % 3) * 30} height="7" rx="3.5" fill="#fbbf24" opacity="0.75" />
              <rect x="70" y={97 + i * 30} width={90 - (i % 2) * 24} height="5" rx="2.5" fill="#fcd9a8" opacity="0.4" />
              <rect x="336" y={88 + i * 30} width="34" height="9" rx="4.5" fill="#f59e0b" opacity="0.8" />
            </g>
          ))}
        </Frame>
      );
    case "mobile":
      return (
        <Frame bg="#101012">
          <rect x="30" y="20" width="150" height="12" rx="6" fill="#27272a" />
          <rect x="30" y="44" width="90" height="8" rx="4" fill="#3f3f46" />
          <circle cx="200" cy="125" r="58" fill="none" stroke="#27272a" strokeWidth="14" />
          <circle
            cx="200"
            cy="125"
            r="58"
            fill="none"
            stroke={accent}
            strokeWidth="14"
            strokeDasharray="240 400"
            strokeLinecap="round"
            transform="rotate(-90 200 125)"
          />
          <rect x="160" y="112" width="80" height="12" rx="6" fill="#e4e4e7" />
          <rect x="176" y="130" width="48" height="8" rx="4" fill="#52525b" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={30 + i * 118} y="196" width="104" height="34" rx="8" fill="#18181b" />
          ))}
        </Frame>
      );
    case "field":
      return (
        <Frame bg="#07130b">
          <rect x="0" y="0" width="400" height="24" fill="#0b2413" />
          <path d="M0 250 L120 130 L210 190 L300 90 L400 160 L400 250 Z" fill="#14532d" opacity="0.55" />
          <path d="M0 250 L120 130 L210 190 L300 90 L400 160" stroke="#4ade80" strokeWidth="2.5" fill="none" opacity="0.8" />
          {[
            [120, 130],
            [210, 190],
            [300, 90],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="#4ade80" />
              <circle cx={x} cy={y} r="14" fill="#4ade80" opacity="0.25" />
            </g>
          ))}
          <rect x="240" y="24" width="140" height="52" rx="10" fill="#0b2413" />
          <rect x="252" y="36" width="84" height="7" rx="3.5" fill="#bbf7d0" opacity="0.8" />
          <rect x="252" y="50" width="112" height="6" rx="3" fill="#4ade80" opacity="0.5" />
          <rect x="252" y="62" width="64" height="6" rx="3" fill="#4ade80" opacity="0.35" />
        </Frame>
      );
  }
}

export const screenAccent: Record<string, string> = {
  nimbus: "#5b8dff",
  insightboard: "#a855f7",
  fluxmart: "#2dd4bf",
  cafe: "#f43f5e",
  fittrack: "#e4e4e7",
  agrosense: "#4ade80",
};
