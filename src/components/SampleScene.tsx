import { useId } from "react";
import type { Scene } from "@/data/entries";

// A simple drawn landscape that stands in for a photo until you upload your own.

type Palette = { sky: [string, string]; sun?: string; layers: string[]; ground: "hills" | "dunes" | "water" | "trees" | "city" };

const palettes: Record<Scene, Palette> = {
  dawn: { sky: ["#8fa6c4", "#f6cfa3"], sun: "#fff1d6", layers: ["#b58c7b", "#8a6561", "#5c4248"], ground: "hills" },
  dusk: { sky: ["#2e2a4f", "#e8846a"], sun: "#ffcf8a", layers: ["#6b3f5a", "#45304a", "#241c33"], ground: "hills" },
  snow: { sky: ["#c3cfdc", "#f4efe9"], sun: "#ffffff", layers: ["#e7ecf1", "#d0d9e3", "#abb8c7"], ground: "hills" },
  desert: { sky: ["#e79f5d", "#f8ddaa"], sun: "#fff4c6", layers: ["#d9844b", "#c06737", "#93482b"], ground: "dunes" },
  sea: { sky: ["#a9c8dc", "#eef4f5"], sun: "#ffffff", layers: ["#6f9fb8", "#4f8099", "#5d7465"], ground: "water" },
  forest: { sky: ["#c5d5c8", "#eef0e5"], layers: ["#8aa691", "#587d65", "#2f5141"], ground: "trees" },
  city: { sky: ["#10172f", "#3c4070"], sun: "#f2e9c9", layers: ["#2a2f55", "#181c36", "#ffd98a"], ground: "city" },
};

const hills = [
  "M0 122 Q60 92 120 112 T240 102 T300 108 V200 H0Z",
  "M0 148 Q70 122 150 142 T300 132 V200 H0Z",
  "M0 174 Q90 152 180 170 T300 162 V200 H0Z",
];
const dunes = ["M0 132 Q100 100 200 132 T300 122 V200 H0Z", "M0 158 Q80 132 170 162 T300 152 V200 H0Z", "M0 184 Q120 166 220 186 T300 182 V200 H0Z"];

// Small repeatable "random" numbers so the drawing is the same on every build.
const wobble = (n: number) => ((n * 37) % 17) / 17;

function Trees({ colours }: { colours: string[] }) {
  return (
    <>
      {colours.map((c, row) => {
        const base = 138 + row * 26;
        const h = 44 + row * 18;
        const w = 16 + row * 7;
        const step = 13 + row * 5;
        const out = [];
        for (let x = -12, i = 0; x < 310; x += step, i++) {
          const top = base - h * (0.7 + 0.3 * wobble(i + row * 7));
          out.push(<path key={x} d={`M${x} ${base + 4} L${x + w / 2} ${top} L${x + w} ${base + 4}Z`} />);
        }
        return (
          <g key={c} fill={c}>
            <rect x="0" y={base} width="300" height={200 - base} />
            {out}
          </g>
        );
      })}
    </>
  );
}

function City({ colours }: { colours: string[] }) {
  const [far, near, light] = colours;
  const rows = [
    { fill: far, base: 150, min: 40, max: 95, start: -5 },
    { fill: near, base: 200, min: 55, max: 110, start: -18 },
  ];
  return (
    <>
      {rows.map((r, ri) => {
        const blocks = [];
        for (let x = r.start, i = 0; x < 310; i++) {
          const w = 22 + Math.round(wobble(i + ri * 5) * 22);
          const h = r.min + Math.round(wobble(i * 3 + ri) * (r.max - r.min));
          const top = r.base - h;
          blocks.push(<rect key={`b${x}`} x={x} y={top} width={w - 3} height={h + 60} fill={r.fill} />);
          if (ri === 1) {
            for (let wy = top + 8; wy < 196; wy += 12) {
              for (let wx = x + 5; wx < x + w - 8; wx += 8) {
                if (wobble(wx + wy) > 0.55) blocks.push(<rect key={`w${wx}-${wy}`} x={wx} y={wy} width="3" height="5" fill={light} opacity="0.85" />);
              }
            }
          }
          x += w;
        }
        return <g key={r.fill}>{blocks}</g>;
      })}
    </>
  );
}

export function SampleScene({ scene = "dawn", label }: { scene?: Scene; label: string }) {
  const id = `s${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const p = palettes[scene];
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="block h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill={`url(#${id})`} />
      {p.sun && <circle cx={scene === "city" ? 230 : 205} cy={scene === "city" ? 45 : 100} r={scene === "city" ? 12 : 22} fill={p.sun} opacity="0.9" />}
      {p.ground === "hills" && p.layers.map((c, i) => <path key={c} d={hills[i]} fill={c} />)}
      {p.ground === "dunes" && p.layers.map((c, i) => <path key={c} d={dunes[i]} fill={c} />)}
      {p.ground === "water" && (
        <>
          <path d="M190 126 Q230 104 268 110 L300 114 V126Z" fill={p.layers[2]} />
          <rect y="125" width="300" height="75" fill={p.layers[0]} />
          <rect y="160" width="300" height="40" fill={p.layers[1]} />
          {[134, 142, 151, 170, 182].map((y, i) => (
            <rect key={y} x={30 + i * 47} y={y} width={60 - i * 6} height="1.6" fill="#fff" opacity="0.45" />
          ))}
        </>
      )}
      {p.ground === "trees" && <Trees colours={p.layers} />}
      {p.ground === "city" && <City colours={p.layers} />}
    </svg>
  );
}
