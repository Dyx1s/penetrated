import { useId } from "react";

const COATS = [
  {
    kind: "spitz",
    fur: "#f4e2bf",
    shade: "#d7b48a",
    light: "#fff6e4",
    muzzle: "#fff3dc",
    ear: "#e7b7a4",
  },
  {
    kind: "pom",
    fur: "#e09a4e",
    shade: "#b86a32",
    light: "#f3c27a",
    muzzle: "#f6d7a4",
    ear: "#d99284",
  },
  {
    kind: "corgi",
    fur: "#8d9098",
    shade: "#5c616c",
    light: "#d5d7dc",
    muzzle: "#f4efe6",
    ear: "#c9847a",
  },
  {
    kind: "peke",
    fur: "#c9844a",
    shade: "#8d542c",
    light: "#e2b07a",
    muzzle: "#5a3a2c",
    ear: "#a86838",
  },
  {
    kind: "spaniel",
    fur: "#c56a32",
    shade: "#8a431f",
    light: "#e39a58",
    muzzle: "#f0c48a",
    ear: "#a34e24",
  },
];

function Legs({ coat, short }) {
  const paw = short ? 108 : 112;
  return (
    <>
      <g className="dog-leg back-leg">
        <path d={`M62 ${short ? 84 : 78} q-6 14-4 24 h16 q4-10 2-24Z`} fill={coat.shade} />
        <ellipse cx="70" cy={paw} rx="10" ry="5" fill={coat.shade} />
      </g>
      <g className="dog-leg front-leg">
        <path d={`M118 ${short ? 86 : 80} q2 14 0 24 h16 q2-12-2-24Z`} fill={coat.shade} />
        <ellipse cx="128" cy={paw} rx="10" ry="5" fill={coat.shade} />
      </g>
    </>
  );
}

function NearLegs({ coat, short, white }) {
  const paw = short ? 110 : 114;
  const fill = white ? "#f7f4ee" : coat.fur;
  return (
    <>
      <g className="dog-leg near-back-leg">
        <path d={`M70 ${short ? 86 : 80} q-4 16-2 26 h16 q3-12 0-26Z`} fill={fill} />
        <ellipse cx="78" cy={paw} rx="11" ry="5.5" fill={fill} />
      </g>
      <g className="dog-leg near-front-leg">
        <path d={`M126 ${short ? 88 : 82} q4 16 1 26 h16 q1-12-3-26Z`} fill={fill} />
        <ellipse cx="136" cy={paw} rx="11" ry="5.5" fill={fill} />
      </g>
    </>
  );
}

function Eye({ x, y, blue }) {
  return (
    <g className="dog-eye">
      <ellipse cx={x} cy={y} rx="5.2" ry="6.2" fill={blue ? "#7eb7d4" : "#2c211c"} />
      <circle cx={x + 1.6} cy={y - 1.8} r="1.7" fill="#fff8ea" />
    </g>
  );
}

function Fluffy({ coat, id }) {
  return (
    <svg className={`crew-dog crew-${coat.kind}`} viewBox="0 0 200 130" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-coat`} cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor={coat.light} />
          <stop offset="55%" stopColor={coat.fur} />
          <stop offset="100%" stopColor={coat.shade} />
        </radialGradient>
      </defs>
      <ellipse className="dog-shadow" cx="108" cy="120" rx="52" ry="6" fill="rgba(0,0,0,0.22)" />
      <g className="dog-figure" stroke="#4a2f28" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <g className="dog-tail">
          <path
            d="M58 72c-22 8-34-8-28-24 5-14 24-18 34-8 8 8 4 22-8 26-8 3-16-2-14-10 2-6 10-8 14-2"
            fill={coat.fur}
          />
          <path d="M42 58c6-8 16-6 18 2" fill="none" stroke={coat.light} strokeWidth="2" />
        </g>
        <Legs coat={coat} />
        <g className="dog-body">
          <path
            d="M48 78c-6-16 8-30 28-32 8-10 24-12 36-4 14-8 32-2 38 12 12 2 18 14 12 24-2 12-16 18-30 16-12 8-28 6-38-2-16 4-34-2-40-14Z"
            fill={`url(#${id}-coat)`}
          />
          <path d="M78 62c8-6 18-4 22 4" fill="none" stroke={coat.light} strokeWidth="2.4" opacity="0.8" />
          <g fill="none" stroke={coat.shade} strokeWidth="1.5" opacity="0.7">
            <path d="M64 70c4-5 9-4 12 0" />
            <path d="M86 58c5-4 11-3 14 2" />
            <path d="M70 84c5 4 11 4 15 0" />
            <path d="M100 78c5 4 11 3 14-1" />
          </g>
        </g>
        <NearLegs coat={coat} />
        <g className="dog-head">
          <g className="dog-ear left-ear">
            <path d="M112 46 L118 18 L132 42 Z" fill={coat.fur} />
            <path d="M118 40 L121 26 L128 40 Z" fill={coat.ear} strokeWidth="1.2" />
          </g>
          <g className="dog-ear right-ear">
            <path d="M148 42 L162 16 L168 44 Z" fill={coat.fur} />
            <path d="M154 40 L160 26 L164 42 Z" fill={coat.ear} strokeWidth="1.2" />
          </g>
          <path
            d="M108 58c-4-14 8-24 22-24 6-8 18-8 26 0 12-2 22 8 20 20 6 8 2 20-8 24-8 8-22 8-32 2-12 2-24-6-28-22Z"
            fill={`url(#${id}-coat)`}
          />
          <path d="M132 70c8-8 22-8 30 0 6 6 2 14-8 16-12 2-22-4-22-16Z" fill={coat.muzzle} strokeWidth="1.6" />
          <Eye x="132" y="56" />
          <Eye x="152" y="56" />
          <path d="M124 48c4-3 10-3 14 0" fill="none" strokeWidth="1.6" />
          <path d="M146 48c4-3 10-3 14 0" fill="none" strokeWidth="1.6" />
          <ellipse cx="154" cy="74" rx="6" ry="4.2" fill="#3a2824" strokeWidth="1.4" />
          <path d="M146 82c6 5 14 5 20 0" fill="none" strokeWidth="1.6" />
          <path d="M156 82c2 6 8 7 10 2" fill="#e27b72" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
}

function Corgi({ coat, id }) {
  return (
    <svg className="crew-dog crew-corgi" viewBox="0 0 210 130" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-coat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={coat.light} />
          <stop offset="45%" stopColor={coat.fur} />
          <stop offset="100%" stopColor={coat.shade} />
        </linearGradient>
      </defs>
      <ellipse className="dog-shadow" cx="112" cy="120" rx="62" ry="6" fill="rgba(0,0,0,0.22)" />
      <g className="dog-figure" stroke="#3d3836" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <g className="dog-tail">
          <path d="M42 78c-10 2-16-6-12-14 6 2 12 6 16 10Z" fill={coat.fur} />
        </g>
        <Legs coat={coat} short />
        <g className="dog-body">
          <path
            d="M40 78c2-16 18-24 40-24 28-4 58 2 78 16 8 8 6 20-4 24-22 8-58 8-86 4-20-2-30-10-28-20Z"
            fill={`url(#${id}-coat)`}
          />
          <path d="M70 70c8 10 18 12 28 6 6 10 18 10 26 2" fill="#6a6e78" stroke="none" opacity="0.55" />
          <path d="M96 86c10 8 28 8 42 2 4 8-8 14-24 14-16 0-24-8-18-16Z" fill={coat.muzzle} strokeWidth="1.5" />
          <path d="M58 76c6-8 14-8 18 0" fill="#4e535c" stroke="none" opacity="0.7" />
          <path d="M84 64c7 2 10 8 6 14" fill="#5a5e68" stroke="none" opacity="0.55" />
          <path d="M118 68c8 1 12 7 8 13" fill="#6d717a" stroke="none" opacity="0.5" />
        </g>
        <NearLegs coat={coat} short white />
        <g className="dog-head">
          <g className="dog-ear left-ear">
            <path d="M138 46 L132 8 L154 38 Z" fill={coat.shade} />
            <path d="M138 38 L138 18 L148 36 Z" fill={coat.ear} strokeWidth="1.2" />
          </g>
          <g className="dog-ear right-ear">
            <path d="M162 40 L178 6 L186 42 Z" fill={coat.fur} />
            <path d="M168 36 L176 16 L180 38 Z" fill={coat.ear} strokeWidth="1.2" />
          </g>
          <path
            d="M132 58c2-16 16-26 34-24 16 2 26 14 24 28 2 12-8 22-22 24-18 2-34-8-36-28Z"
            fill={`url(#${id}-coat)`}
          />
          <path d="M150 40c4 16 2 28-6 38 10 4 22 2 28-6-8-10-10-22-8-34Z" fill={coat.muzzle} strokeWidth="1.5" />
          <path d="M148 72c10-6 26-4 32 4 4 6-2 14-14 16-12 0-20-8-18-20Z" fill={coat.muzzle} strokeWidth="1.5" />
          <Eye x="154" y="56" blue />
          <Eye x="172" y="56" />
          <path d="M146 48c4-3 10-3 14 1" fill="none" strokeWidth="1.6" />
          <path d="M166 48c4-3 10-2 12 2" fill="none" strokeWidth="1.6" />
          <ellipse cx="176" cy="76" rx="6.5" ry="4.4" fill="#2a2422" strokeWidth="1.4" />
          <path d="M164 84c6 5 14 5 20-1" fill="none" strokeWidth="1.6" />
          <path d="M174 84c1 7 8 8 11 2" fill="#e27b72" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
}

function Peke({ coat, id }) {
  return (
    <svg className="crew-dog crew-peke" viewBox="0 0 190 120" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-coat`} cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor={coat.light} />
          <stop offset="58%" stopColor={coat.fur} />
          <stop offset="100%" stopColor={coat.shade} />
        </radialGradient>
      </defs>
      <ellipse className="dog-shadow" cx="100" cy="110" rx="48" ry="6" fill="rgba(0,0,0,0.22)" />
      <g className="dog-figure" stroke="#4a2f28" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <g className="dog-tail">
          <path d="M46 70c-16 10-22-2-14-12 8-6 18 0 20 8-4 6-10 8-6 4Z" fill={coat.fur} />
        </g>
        <g className="dog-leg back-leg">
          <path d="M58 78q-4 12-2 20 h14 q3-8 0-20Z" fill={coat.shade} />
          <ellipse cx="64" cy="100" rx="9" ry="4.5" fill="#f3efe6" />
        </g>
        <g className="dog-leg front-leg">
          <path d="M108 80q2 12 0 20 h14 q2-8-1-20Z" fill={coat.shade} />
          <ellipse cx="116" cy="102" rx="9" ry="4.5" fill="#f3efe6" />
        </g>
        <g className="dog-body">
          <path
            d="M42 74c-2-14 12-24 30-24 16-8 36-4 44 8 12 2 16 14 8 22-4 10-18 14-32 12-14 6-30 2-38-8-10-2-14-6-12-10Z"
            fill={`url(#${id}-coat)`}
          />
          <path d="M78 78c8 8 22 8 32 2" fill="#f0e2cc" stroke="none" opacity="0.55" />
          <g fill="none" stroke={coat.shade} strokeWidth="1.4" opacity="0.65">
            <path d="M56 68c4-4 9-3 11 1" />
            <path d="M74 60c5-3 10-2 12 2" />
            <path d="M60 80c4 3 9 3 12 0" />
          </g>
        </g>
        <g className="dog-leg near-back-leg">
          <path d="M66 80q-2 14 0 22 h14 q2-10-1-22Z" fill={coat.fur} />
          <ellipse cx="73" cy="104" rx="10" ry="5" fill="#f7f3ea" />
        </g>
        <g className="dog-leg near-front-leg">
          <path d="M114 82q3 14 1 22 h14 q1-10-2-22Z" fill={coat.fur} />
          <ellipse cx="122" cy="106" rx="10" ry="5" fill="#f7f3ea" />
        </g>
        <g className="dog-head">
          <g className="dog-ear left-ear">
            <path d="M108 48c-16 2-22 18-16 34 8-4 16-14 18-28Z" fill={coat.ear} />
          </g>
          <g className="dog-ear right-ear">
            <path d="M142 46c16 4 20 22 12 36-8-4-14-16-14-30Z" fill={coat.shade} />
          </g>
          <path
            d="M104 54c0-14 12-22 28-22 16 0 28 10 28 22 2 12-6 22-18 24-16 4-34-4-38-24Z"
            fill={`url(#${id}-coat)`}
          />
          <path d="M118 62c6-6 22-6 30 2 4 8-2 16-14 16-12 0-20-8-16-18Z" fill={coat.muzzle} strokeWidth="1.5" />
          <Eye x="122" y="54" />
          <Eye x="142" y="54" />
          <path d="M114 46c4-2 10-2 14 1" fill="none" strokeWidth="1.5" />
          <path d="M136 46c4-2 10-2 14 1" fill="none" strokeWidth="1.5" />
          <ellipse cx="134" cy="68" rx="7" ry="5" fill="#2c211c" strokeWidth="1.3" />
          <path d="M126 76c6 4 12 4 18 0" fill="none" strokeWidth="1.5" />
          <path d="M134 76c1 5 6 6 8 2" fill="#d97970" strokeWidth="1.1" />
        </g>
      </g>
    </svg>
  );
}

function Spaniel({ coat, id }) {
  return (
    <svg className="crew-dog crew-spaniel" viewBox="0 0 210 136" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-coat`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={coat.light} />
          <stop offset="50%" stopColor={coat.fur} />
          <stop offset="100%" stopColor={coat.shade} />
        </linearGradient>
      </defs>
      <ellipse className="dog-shadow" cx="112" cy="126" rx="58" ry="6" fill="rgba(0,0,0,0.22)" />
      <g className="dog-figure" stroke="#4a2a1c" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <g className="dog-tail">
          <path d="M48 78c-18 4-28-8-22-20 8-8 20-2 24 8 2 8-2 14-2 12Z" fill={coat.fur} />
          <path d="M34 70c6 8 12 8 16 2" fill="none" stroke={coat.light} strokeWidth="2" />
        </g>
        <g className="dog-leg back-leg">
          <path d="M64 86q-6 16-2 28 h16 q4-12 0-28Z" fill={coat.shade} />
          <ellipse cx="72" cy="116" rx="11" ry="5" fill="#f4efe6" />
        </g>
        <g className="dog-leg front-leg">
          <path d="M124 88q2 16 0 28 h16 q2-12-2-28Z" fill={coat.shade} />
          <ellipse cx="134" cy="118" rx="11" ry="5" fill="#f4efe6" />
        </g>
        <g className="dog-body">
          <path
            d="M46 82c0-16 16-28 38-28 22-6 48 0 62 14 10 8 8 22-4 28-18 8-50 10-74 4-16-4-24-10-22-18Z"
            fill={`url(#${id}-coat)`}
          />
          <path d="M92 88c8 10 28 12 44 4-2 10-16 16-32 14-12-2-18-10-12-18Z" fill="#f6f1e8" strokeWidth="1.5" />
          <g fill="none" stroke={coat.shade} strokeWidth="1.5" opacity="0.7">
            <path d="M62 74c8 6 8 14 2 20" />
            <path d="M78 70c8 7 8 16 1 22" />
            <path d="M108 72c7 6 6 14 0 20" />
          </g>
        </g>
        <g className="dog-leg near-back-leg">
          <path d="M74 88q-3 18 0 30 h16 q3-14-1-30Z" fill={coat.fur} />
          <ellipse cx="82" cy="120" rx="12" ry="5.5" fill="#f7f3ea" />
        </g>
        <g className="dog-leg near-front-leg">
          <path d="M132 90q4 18 1 30 h16 q1-14-3-30Z" fill={coat.fur} />
          <ellipse cx="142" cy="122" rx="12" ry="5.5" fill="#f7f3ea" />
        </g>
        <g className="dog-head">
          <g className="dog-ear left-ear">
            <path d="M128 50c-18 4-24 28-14 48 10-6 18-22 20-40Z" fill={coat.ear} />
            <path d="M122 78c4 8 4 16 0 22" fill="none" stroke={coat.light} strokeWidth="1.6" />
          </g>
          <path
            d="M126 58c2-14 16-24 34-22 16 2 26 14 24 28 2 12-8 22-22 24-18 2-34-10-36-30Z"
            fill={`url(#${id}-coat)`}
          />
          <g className="dog-ear right-ear">
            <path d="M158 48c18 2 26 26 16 48-10-4-18-20-18-40Z" fill={coat.shade} />
            <path d="M168 74c2 10 0 18-4 24" fill="none" stroke={coat.light} strokeWidth="1.6" />
          </g>
          <path d="M146 72c8-8 24-6 30 2 4 8-2 16-14 18-12 0-20-8-16-20Z" fill={coat.muzzle} strokeWidth="1.5" />
          <Eye x="148" y="58" />
          <Eye x="168" y="58" />
          <path d="M140 50c4-3 10-3 14 0" fill="none" strokeWidth="1.6" />
          <path d="M162 50c4-3 10-2 14 1" fill="none" strokeWidth="1.6" />
          <ellipse cx="170" cy="76" rx="6.5" ry="4.4" fill="#2c211c" strokeWidth="1.4" />
          <path d="M158 84c6 5 14 5 20-1" fill="none" strokeWidth="1.6" />
        </g>
      </g>
    </svg>
  );
}

export default function CrewDog({ index = 0 }) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const coat = COATS[index] || COATS[0];
  if (coat.kind === "corgi") return <Corgi coat={coat} id={rawId} />;
  if (coat.kind === "peke") return <Peke coat={coat} id={rawId} />;
  if (coat.kind === "spaniel") return <Spaniel coat={coat} id={rawId} />;
  return <Fluffy coat={coat} id={rawId} />;
}
