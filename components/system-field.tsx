"use client";

const nodes = [
  [92, 62],
  [238, 100],
  [385, 54],
  [522, 132],
  [655, 72],
  [778, 164],
  [164, 245],
  [324, 224],
  [466, 294],
  [622, 252],
  [744, 354],
  [92, 388],
  [270, 412],
  [452, 450],
  [648, 438],
] as const;

const paths = [
  [0, 1], [1, 2], [1, 6], [2, 3], [3, 4], [3, 7], [4, 5], [5, 9],
  [6, 7], [6, 11], [7, 8], [8, 9], [8, 13], [9, 10], [9, 14], [11, 12],
  [12, 13], [13, 14],
] as const;

export function SystemField() {
  return (
    <div className="system-field" aria-hidden="true">
      <svg viewBox="0 0 860 520" role="presentation">
        <defs>
          <radialGradient id="nodeGlow">
            <stop offset="0" stopColor="#f8fbff" />
            <stop offset="0.24" stopColor="#86a8ff" />
            <stop offset="1" stopColor="#164cff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lineGradient" x1="0" x2="1">
            <stop offset="0" stopColor="#164cff" stopOpacity="0.05" />
            <stop offset="0.5" stopColor="#8aa8ff" stopOpacity="0.75" />
            <stop offset="1" stopColor="#164cff" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <g className="system-field__lines">
          {paths.map(([from, to], index) => (
            <line
              key={`${from}-${to}`}
              x1={nodes[from][0]}
              y1={nodes[from][1]}
              x2={nodes[to][0]}
              y2={nodes[to][1]}
              style={{ animationDelay: `${index * -0.17}s` }}
            />
          ))}
        </g>
        <g className="system-field__nodes">
          {nodes.map(([x, y], index) => (
            <g key={`${x}-${y}`} style={{ animationDelay: `${index * -0.23}s` }}>
              <circle cx={x} cy={y} r="20" fill="url(#nodeGlow)" opacity="0.42" />
              <circle cx={x} cy={y} r={index === 8 ? 5 : 2.4} />
            </g>
          ))}
        </g>
        <g className="system-field__core">
          <circle cx="466" cy="294" r="78" />
          <circle cx="466" cy="294" r="108" />
          <path d="M466 186V402M358 294H574" />
        </g>
      </svg>
      <div className="system-field__label system-field__label--one">
        <span>CORE.LOGIC</span>
        <strong>01</strong>
      </div>
      <div className="system-field__label system-field__label--two">
        <span>SYSTEM.ONLINE</span>
        <i />
      </div>
      <div className="system-field__scan" />
    </div>
  );
}
