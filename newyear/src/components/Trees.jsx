function Tree({ className, lights }) {
  return (
    <svg className={className} viewBox="0 0 120 180" aria-hidden="true">
      <ellipse cx="60" cy="172" rx="34" ry="7" fill="#04140f" opacity="0.45" />
      <rect x="52" y="142" width="16" height="28" rx="3" fill="#6b4226" />
      <polygon points="60,8 104,62 16,62" fill="#1f7a4d" />
      <polygon points="60,28 112,92 8,92" fill="#186844" />
      <polygon points="60,52 118,128 2,128" fill="#145c3b" />
      <polygon points="60,78 114,150 6,150" fill="#0f4d32" />
      <polygon points="60,8 78,40 60,34" fill="#2f9a62" opacity="0.55" />
      {lights.map((light) => (
        <circle key={`${light.x}-${light.y}`} cx={light.x} cy={light.y} r={light.r} fill={light.fill} />
      ))}
      <polygon points="60,2 64,12 74,12 66,18 69,28 60,22 51,28 54,18 46,12 56,12" fill="#f6dc96" />
    </svg>
  );
}

const GOLD = [
  { x: 46, y: 48, r: 3.2, fill: "#f6dc96" },
  { x: 72, y: 54, r: 2.6, fill: "#ffe7a8" },
  { x: 38, y: 78, r: 3, fill: "#e2b657" },
  { x: 80, y: 86, r: 2.8, fill: "#f6dc96" },
  { x: 52, y: 104, r: 3.1, fill: "#fff6d2" },
  { x: 70, y: 118, r: 2.7, fill: "#e2b657" },
  { x: 34, y: 122, r: 2.5, fill: "#f6dc96" },
  { x: 86, y: 132, r: 2.6, fill: "#ffe7a8" },
];

export default function Trees() {
  return (
    <div className="trees" aria-hidden="true">
      <Tree className="tree tree-left" lights={GOLD} />
      <Tree className="tree tree-right" lights={GOLD} />
      <Tree className="tree tree-corner" lights={GOLD.slice(0, 5)} />
    </div>
  );
}
