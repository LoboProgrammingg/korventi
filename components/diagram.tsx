import type { ReactNode } from "react";
import type {
  BarsDiagram,
  CycleDiagram,
  ForkDiagram,
  LadderDiagram,
  DiagramSpec,
  FlowDiagram,
  FunnelDiagram,
  HubDiagram,
  MatrixDiagram,
  StackDiagram,
  TimelineDiagram,
} from "@/data/diagrams";

/* Average advance of an uppercase Barlow Condensed 700 glyph, in em: used to fit labels to their boxes. */
const GLYPH_EM = 0.5;
const LABEL = 21;
const ARROW_HEAD = 9;

type Drawing = { width: number; height: number; body: ReactNode };

/** One or two balanced lines, so a label fits a box without shrinking the type. */
function splitLabel(text: string, maxChars: number) {
  if (text.length <= maxChars || !text.includes(" ")) return [text];
  const words = text.split(" ");
  let best = [text];
  let bestGap = Infinity;
  for (let cut = 1; cut < words.length; cut++) {
    const first = words.slice(0, cut).join(" ");
    const second = words.slice(cut).join(" ");
    const gap = Math.abs(first.length - second.length);
    if (gap < bestGap) {
      best = [first, second];
      bestGap = gap;
    }
  }
  return best;
}

function Label({
  x,
  y,
  text,
  width,
  size = LABEL,
  anchor = "middle",
  className = "dg-text",
}: {
  x: number;
  y: number;
  text: string;
  width: number;
  size?: number;
  anchor?: "start" | "middle" | "end";
  className?: string;
}) {
  const maxChars = Math.max(4, Math.floor(width / (size * GLYPH_EM)));
  const lines = splitLabel(text, maxChars);
  const lineHeight = size * 1.05;
  const top = y - ((lines.length - 1) * lineHeight) / 2;
  return (
    <text className={className} x={x} y={top} fontSize={size} textAnchor={anchor} dominantBaseline="central">
      {lines.map((line, index) => {
        // A line still wider than its box is condensed to fit rather than overflow.
        const squeeze = line.length * size * GLYPH_EM > width;
        return (
          <tspan
            key={line}
            x={x}
            dy={index ? lineHeight : 0}
            {...(squeeze ? { textLength: width, lengthAdjust: "spacingAndGlyphs" } : {})}
          >
            {line}
          </tspan>
        );
      })}
    </text>
  );
}

function Box({
  x,
  y,
  w,
  h,
  text,
  tone = "plain",
  size = LABEL,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  tone?: "plain" | "accent" | "outline";
  size?: number;
}) {
  return (
    <g className={`dg-box dg-box--${tone}`}>
      <rect className="dg-line" x={x} y={y} width={w} height={h} rx={3} />
      <Label x={x + w / 2} y={y + h / 2} text={text} width={w - 18} size={size} />
    </g>
  );
}

/* Long chains get smaller labels in the wide drawing so each box keeps two short lines. */
const chainLabel = (n: number) => (n > 5 ? 16 : n > 4 ? 18 : LABEL);

/** A straight connector with an arrowhead at (x2, y2). */
function Arrow({ x1, y1, x2, y2, accent = false }: { x1: number; y1: number; x2: number; y2: number; accent?: boolean }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (turn: number) =>
    `${x2 - ARROW_HEAD * Math.cos(angle + turn)},${y2 - ARROW_HEAD * Math.sin(angle + turn)}`;
  return (
    <g className={accent ? "dg-arrow dg-arrow--accent" : "dg-arrow"}>
      <path className="dg-line" d={`M${x1},${y1} L${x2},${y2}`} />
      <polygon className="dg-head" points={`${x2},${y2} ${head(0.45)} ${head(-0.45)}`} />
    </g>
  );
}

function Marker({ x, y, n, r = 15 }: { x: number; y: number; n: number; r?: number }) {
  return (
    <g className="dg-marker">
      <circle cx={x} cy={y} r={r} />
      <text x={x} y={y} fontSize={r * 1.15} textAnchor="middle" dominantBaseline="central">
        {n}
      </text>
    </g>
  );
}

const tone = (index: number, highlight?: number) => (index === highlight ? "accent" : "plain");

function flowWide(spec: FlowDiagram): Drawing {
  const n = spec.steps.length;
  const width = Math.min(1000, n * 235);
  const gap = n > 5 ? 30 : 48;
  const boxW = (width - 20 - (n - 1) * gap) / n;
  const boxY = 66;
  const boxH = 78;
  const loopY = boxY + boxH + 52;
  const centre = (i: number) => 10 + i * (boxW + gap) + boxW / 2;
  const [loopFrom, loopTo] = [spec.loopFrom ?? n - 1, spec.loopTo ?? 0];
  const loopMid = (centre(loopFrom) + centre(loopTo)) / 2;
  return {
    width,
    height: spec.loop ? loopY + 26 : boxY + boxH + 12,
    body: (
      <>
        {spec.loop && (
          <g className="dg-arrow dg-arrow--accent">
            <path className="dg-line" d={`M${centre(loopFrom)},${boxY + boxH} V${loopY} H${centre(loopTo)} V${boxY + boxH + 10}`} />
            <polygon
              className="dg-head"
              points={`${centre(loopTo)},${boxY + boxH + 2} ${centre(loopTo) - 7},${boxY + boxH + 13} ${centre(loopTo) + 7},${boxY + boxH + 13}`}
            />
            <rect className="dg-knockout" x={loopMid - 70} y={loopY - 14} width={140} height={28} />
            <Label x={loopMid} y={loopY} text={spec.loop} width={130} size={17} className="dg-text dg-text--accent" />
          </g>
        )}
        {spec.steps.map((step, i) => (
          <g key={step}>
            <Marker x={centre(i)} y={26} n={i + 1} />
            <Box x={10 + i * (boxW + gap)} y={boxY} w={boxW} h={boxH} text={step} tone={tone(i, spec.highlight)} size={chainLabel(n)} />
            {i < n - 1 && (
              <Arrow x1={10 + i * (boxW + gap) + boxW + 6} y1={boxY + boxH / 2} x2={10 + (i + 1) * (boxW + gap) - 6} y2={boxY + boxH / 2} />
            )}
          </g>
        ))}
      </>
    ),
  };
}

function flowTall(spec: FlowDiagram): Drawing {
  const width = 360;
  const boxX = 66;
  const boxW = 236;
  const boxH = 60;
  const gap = 34;
  const n = spec.steps.length;
  const top = (i: number) => 8 + i * (boxH + gap);
  const height = top(n - 1) + boxH + 8;
  const [loopFrom, loopTo] = [spec.loopFrom ?? n - 1, spec.loopTo ?? 0];
  return {
    width,
    height,
    body: (
      <>
        {spec.loop && (
          <g className="dg-arrow dg-arrow--accent">
            <path
              className="dg-line"
              d={`M${boxX + boxW},${top(loopFrom) + boxH / 2} H${width - 14} V${top(loopTo) + boxH / 2} H${boxX + boxW + 10}`}
            />
            <polygon
              className="dg-head"
              points={`${boxX + boxW + 2},${top(loopTo) + boxH / 2} ${boxX + boxW + 13},${top(loopTo) + boxH / 2 - 7} ${boxX + boxW + 13},${top(loopTo) + boxH / 2 + 7}`}
            />
          </g>
        )}
        {spec.steps.map((step, i) => (
          <g key={step}>
            <Marker x={30} y={top(i) + boxH / 2} n={i + 1} />
            <Box x={boxX} y={top(i)} w={boxW} h={boxH} text={step} tone={tone(i, spec.highlight)} />
            {i < n - 1 && <Arrow x1={boxX + boxW / 2} y1={top(i) + boxH + 5} x2={boxX + boxW / 2} y2={top(i + 1) - 5} />}
          </g>
        ))}
      </>
    ),
  };
}

function stack(spec: StackDiagram): Drawing {
  const width = 560;
  const boxW = 470;
  const boxH = 58;
  const gap = 24;
  const x = (width - boxW) / 2;
  const top = (i: number) => 8 + i * (boxH + gap);
  return {
    width,
    height: top(spec.layers.length - 1) + boxH + 8,
    body: spec.layers.map((layer, i) => (
      <g key={layer}>
        {i > 0 && <path className="dg-line dg-connector" d={`M${width / 2},${top(i) - gap} V${top(i)}`} />}
        <Box x={x} y={top(i)} w={boxW} h={boxH} text={layer} tone={i === spec.highlight ? "outline" : "plain"} />
      </g>
    )),
  };
}

function matrix(spec: MatrixDiagram): Drawing {
  const left = 74;
  const top = 14;
  const cellW = 236;
  const cellH = 176;
  const bottom = top + cellH * 2;
  return {
    width: left + cellW * 2 + 30,
    height: bottom + 64,
    body: (
      <>
        <Arrow x1={left - 22} y1={bottom + 16} x2={left - 22} y2={top} />
        <Arrow x1={left - 22} y1={bottom + 16} x2={left + cellW * 2 + 24} y2={bottom + 16} />
        <g transform={`rotate(-90 ${left - 46} ${top + cellH})`}>
          <Label x={left - 46} y={top + cellH} text={spec.y} width={cellH * 2} size={17} />
        </g>
        <Label x={left + cellW} y={bottom + 46} text={spec.x} width={cellW * 2} size={17} />
        {spec.cells.map((cell, i) => (
          <Box
            key={cell}
            x={left + (i % 2) * cellW}
            y={top + Math.floor(i / 2) * cellH}
            w={cellW}
            h={cellH}
            text={cell}
            tone={tone(i, spec.highlight)}
          />
        ))}
      </>
    ),
  };
}

function funnel(spec: FunnelDiagram): Drawing {
  const width = 560;
  const levelH = 58;
  const gap = 12;
  const n = spec.levels.length;
  const half = (i: number) => 240 - (i * 140) / Math.max(1, n);
  return {
    width,
    height: 8 + n * (levelH + gap),
    body: spec.levels.map((level, i) => {
      const y = 8 + i * (levelH + gap);
      const [a, b] = [half(i), half(i + 1)];
      const c = width / 2;
      return (
        <g key={level} className={`dg-box dg-box--${tone(i, spec.highlight)}`}>
          <polygon className="dg-line" points={`${c - a},${y} ${c + a},${y} ${c + b},${y + levelH} ${c - b},${y + levelH}`} />
          <Label x={c} y={y + levelH / 2} text={level} width={b * 2 - 30} />
        </g>
      );
    }),
  };
}

function timelineWide(spec: TimelineDiagram): Drawing {
  const n = spec.points.length;
  const width = Math.min(1000, 160 + (n - 1) * 200);
  const step = (width - 160) / Math.max(1, n - 1);
  const x = (i: number) => 80 + i * step;
  return {
    width,
    height: 150,
    body: (
      <>
        {spec.points.slice(1).map((point, i) => (
          <path key={point} className="dg-line" d={`M${x(i) + 24},44 H${x(i + 1) - 24}`} />
        ))}
        {spec.points.map((point, i) => (
          <g key={point} className={i === spec.current ? "dg-node dg-node--accent" : "dg-node"}>
            <circle className="dg-line" cx={x(i)} cy={44} r={24} />
            <text className="dg-num" x={x(i)} y={44} fontSize={22} textAnchor="middle" dominantBaseline="central">
              {i + 1}
            </text>
            <Label x={x(i)} y={110} text={point} width={step - 14} size={19} />
          </g>
        ))}
      </>
    ),
  };
}

function timelineTall(spec: TimelineDiagram): Drawing {
  const gap = 78;
  const y = (i: number) => 32 + i * gap;
  return {
    width: 360,
    height: y(spec.points.length - 1) + 32,
    body: (
      <>
        {spec.points.slice(1).map((point, i) => (
          <path key={point} className="dg-line" d={`M44,${y(i) + 24} V${y(i + 1) - 24}`} />
        ))}
        {spec.points.map((point, i) => (
          <g key={point} className={i === spec.current ? "dg-node dg-node--accent" : "dg-node"}>
            <circle className="dg-line" cx={44} cy={y(i)} r={24} />
            <text className="dg-num" x={44} y={y(i)} fontSize={22} textAnchor="middle" dominantBaseline="central">
              {i + 1}
            </text>
            <Label x={90} y={y(i)} text={point} width={250} anchor="start" />
          </g>
        ))}
      </>
    ),
  };
}

function hub(spec: HubDiagram): Drawing {
  const width = 600;
  const height = 440;
  const [cx, cy] = [width / 2, height / 2];
  const nodeW = 156;
  const nodeH = 56;
  const n = spec.nodes.length;
  const at = (i: number) => {
    const angle = ((-135 + (i * 360) / n) * Math.PI) / 180;
    return [cx + 205 * Math.cos(angle), cy + 160 * Math.sin(angle)];
  };
  return {
    width,
    height,
    body: (
      <>
        {spec.nodes.map((node, i) => {
          const [x, y] = at(i);
          return <path key={node} className="dg-line dg-connector" d={`M${cx},${cy} L${x},${y}`} />;
        })}
        {spec.nodes.map((node, i) => {
          const [x, y] = at(i);
          return (
            <Box key={node} x={x - nodeW / 2} y={y - nodeH / 2} w={nodeW} h={nodeH} text={node} tone={i === spec.highlight ? "outline" : "plain"} />
          );
        })}
        <g className="dg-core">
          <circle className="dg-line" cx={cx} cy={cy} r={72} />
          <Label x={cx} y={cy} text={spec.core} width={120} size={24} />
        </g>
      </>
    ),
  };
}

function cycle(spec: CycleDiagram): Drawing {
  const width = 560;
  const height = 460;
  const [cx, cy] = [width / 2, height / 2];
  const r = 168;
  const n = spec.steps.length;
  const angleOf = (i: number) => -90 + (i * 360) / n;
  const point = (deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
  const clearance = 26;
  return {
    width,
    height,
    body: (
      <>
        {spec.steps.map((step, i) => {
          const from = angleOf(i) + clearance;
          const to = angleOf(i + 1) - clearance;
          const [x1, y1] = point(from);
          const [x2, y2] = point(to);
          const tangent = ((to + 90) * Math.PI) / 180;
          const head = (turn: number) =>
            `${x2 - ARROW_HEAD * Math.cos(tangent + turn)},${y2 - ARROW_HEAD * Math.sin(tangent + turn)}`;
          return (
            <g key={step} className="dg-arrow dg-arrow--accent">
              <path className="dg-line" d={`M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`} />
              <polygon className="dg-head" points={`${x2},${y2} ${head(0.45)} ${head(-0.45)}`} />
            </g>
          );
        })}
        {spec.steps.map((step, i) => {
          const [x, y] = point(angleOf(i));
          return <Box key={step} x={x - 82} y={y - 28} w={164} h={56} text={step} tone={tone(i, spec.highlight)} />;
        })}
      </>
    ),
  };
}


function ladderWide(spec: LadderDiagram): Drawing {
  const width = 1000;
  const n = spec.steps.length;
  const gap = 12;
  const boxW = (width - 20 - (n - 1) * gap) / n;
  const boxH = 70;
  const rise = Math.min(34, 150 / Math.max(1, n - 1));
  const top = (i: number) => 30 + (n - 1 - i) * rise;
  const base = top(0) + boxH;
  return {
    width,
    height: base + (spec.axis ? 70 : 12),
    body: (
      <>
        {spec.steps.map((step, i) => (
          <g key={step}>
            <Marker x={10 + i * (boxW + gap) + 16} y={top(i) - 14} n={i + 1} r={12} />
            <Box x={10 + i * (boxW + gap)} y={top(i)} w={boxW} h={boxH} text={step} tone={tone(i, spec.highlight)} size={chainLabel(n)} />
          </g>
        ))}
        {spec.axis && (
          <>
            <Arrow x1={10} y1={base + 26} x2={width - 10} y2={base + 26} accent />
            <Label x={14} y={base + 52} text={spec.axis[0]} width={300} size={16} anchor="start" />
            <Label x={width - 14} y={base + 52} text={spec.axis[1]} width={300} size={16} anchor="end" />
          </>
        )}
      </>
    ),
  };
}

function ladderTall(spec: LadderDiagram): Drawing {
  const n = spec.steps.length;
  const boxH = 54;
  const gap = 14;
  const indent = Math.min(22, 90 / Math.max(1, n - 1));
  const top = (i: number) => 8 + (n - 1 - i) * (boxH + gap);
  return {
    width: 360,
    height: top(0) + boxH + 8,
    body: spec.steps.map((step, i) => (
      <g key={step}>
        <Marker x={22} y={top(i) + boxH / 2} n={i + 1} r={13} />
        <Box x={48 + i * indent} y={top(i)} w={300 - (n - 1) * indent} h={boxH} text={step} tone={tone(i, spec.highlight)} />
      </g>
    )),
  };
}

function bars(spec: BarsDiagram): Drawing {
  const width = 600;
  const plotTop = 76;
  const plotH = 300;
  const posMax = Math.max(0, ...spec.bars.map((bar) => bar.value));
  const negMax = Math.abs(Math.min(0, ...spec.bars.map((bar) => bar.value)));
  const unit = (plotH - 40) / Math.max(1e-9, posMax + negMax);
  const slot = (width - 120) / spec.bars.length;
  const zeroY = plotTop + 20 + posMax * unit;
  return {
    width,
    height: plotTop + plotH + 96,
    body: (
      <>
        {spec.stamp && (
          <g className="dg-box dg-box--outline">
            <rect className="dg-line" x={width - 230} y={25} width={222} height={34} rx={3} />
            <Label x={width - 119} y={42} text={spec.stamp} width={206} size={15} />
          </g>
        )}
        <Label x={60} y={plotTop - 34} text={spec.axis} width={280} size={15} anchor="start" />
        {spec.bars.map((bar, i) => {
          const h = Math.abs(bar.value) * unit;
          const x = 100 + i * slot + slot / 2 - 60;
          const y = bar.value >= 0 ? zeroY - h : zeroY;
          const valueY = bar.value >= 0 ? y - 18 : y + h + 18;
          return (
            <g key={bar.label} className={`dg-box dg-box--${bar.value >= 0 ? "accent" : "plain"}`}>
              <rect className="dg-line" x={x} y={y} width={120} height={Math.max(h, 2)} rx={2} />
              <text className="dg-num" x={x + 60} y={valueY} fontSize={24} textAnchor="middle" dominantBaseline="central">
                {bar.display}
              </text>
              <Label x={x + 60} y={plotTop + plotH + 34} text={bar.label} width={slot - 20} size={17} />
              {bar.note && <Label x={x + 60} y={plotTop + plotH + 72} text={bar.note} width={slot - 20} size={14} />}
            </g>
          );
        })}
        <path className="dg-line" d={`M60,${zeroY} H${width - 20}`} />
        <Label x={46} y={zeroY} text="0" width={20} size={15} anchor="end" />
      </>
    ),
  };
}

function Diamond({ cx, cy, w, h, text }: { cx: number; cy: number; w: number; h: number; text: string }) {
  return (
    <g className="dg-box dg-box--accent">
      <polygon className="dg-line" points={`${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}`} />
      <Label x={cx} y={cy} text={text} width={w * 0.58} size={15} />
    </g>
  );
}

function forkWide(spec: ForkDiagram): Drawing {
  const width = 1000;
  const laneSteps = Math.max(...spec.lanes.map((lane) => lane.steps.length));
  const columns = spec.start.length + 1 + laneSteps;
  const gap = 34;
  const colW = (width - 20 - (columns - 1) * gap) / columns;
  const boxH = 64;
  const laneGap = 120;
  const laneY = (j: number) => 30 + j * laneGap;
  const midY = laneY(0) + ((spec.lanes.length - 1) * laneGap) / 2 + boxH / 2;
  const colX = (c: number) => 10 + c * (colW + gap);
  const decisionCol = spec.start.length;
  const size = chainLabel(columns);
  return {
    width,
    height: laneY(spec.lanes.length - 1) + boxH + 16,
    body: (
      <>
        {spec.start.map((step, i) => (
          <g key={step}>
            <Box x={colX(i)} y={midY - boxH / 2} w={colW} h={boxH} text={step} size={size} />
            <Arrow x1={colX(i) + colW + 5} y1={midY} x2={colX(i + 1) - 5} y2={midY} />
          </g>
        ))}
        <Diamond cx={colX(decisionCol) + colW / 2} cy={midY} w={colW + 18} h={boxH + 34} text={spec.decision} />
        {spec.lanes.map((lane, j) => {
          const y = laneY(j) + boxH / 2;
          const fromX = colX(decisionCol) + colW / 2;
          return (
            <g key={lane.label}>
              <g className="dg-arrow">
                <path className="dg-line" d={`M${fromX},${y < midY ? midY - (boxH + 34) / 2 : midY + (boxH + 34) / 2} V${y} H${colX(decisionCol + 1) - 6}`} />
                <polygon className="dg-head" points={`${colX(decisionCol + 1) - 2},${y} ${colX(decisionCol + 1) - 12},${y - 6} ${colX(decisionCol + 1) - 12},${y + 6}`} />
              </g>
              <Label x={fromX + 10} y={y - 14} text={lane.label} width={colW + gap} size={14} anchor="start" className="dg-text dg-text--accent" />
              {lane.steps.map((step, i) => (
                <g key={step}>
                  <Box x={colX(decisionCol + 1 + i)} y={laneY(j)} w={colW} h={boxH} text={step} size={size} />
                  {i < lane.steps.length - 1 && (
                    <Arrow x1={colX(decisionCol + 1 + i) + colW + 5} y1={y} x2={colX(decisionCol + 2 + i) - 5} y2={y} />
                  )}
                </g>
              ))}
            </g>
          );
        })}
      </>
    ),
  };
}

function forkTall(spec: ForkDiagram): Drawing {
  const width = 360;
  const boxH = 52;
  const gap = 26;
  const startTop = (i: number) => 8 + i * (boxH + gap);
  const decisionY = startTop(spec.start.length) + 44;
  const laneTop = decisionY + 70;
  const laneW = (width - 30) / spec.lanes.length;
  const laneSteps = Math.max(...spec.lanes.map((lane) => lane.steps.length));
  return {
    width,
    height: laneTop + 30 + laneSteps * (boxH + gap),
    body: (
      <>
        {spec.start.map((step, i) => (
          <g key={step}>
            <Box x={60} y={startTop(i)} w={240} h={boxH} text={step} />
            <Arrow x1={180} y1={startTop(i) + boxH + 4} x2={180} y2={i < spec.start.length - 1 ? startTop(i + 1) - 4 : decisionY - 44} />
          </g>
        ))}
        <Diamond cx={180} cy={decisionY} w={220} h={84} text={spec.decision} />
        {spec.lanes.map((lane, j) => {
          const cx = 15 + j * laneW + laneW / 2;
          return (
            <g key={lane.label}>
              <Arrow x1={180} y1={decisionY + 42} x2={cx} y2={laneTop + 24} accent />
              <Label x={cx} y={laneTop + 6} text={lane.label} width={laneW - 10} size={13} className="dg-text dg-text--accent" />
              {lane.steps.map((step, i) => (
                <g key={step}>
                  <Box x={cx - laneW / 2 + 6} y={laneTop + 30 + i * (boxH + gap)} w={laneW - 12} h={boxH} text={step} size={16} />
                  {i < lane.steps.length - 1 && (
                    <Arrow x1={cx} y1={laneTop + 30 + i * (boxH + gap) + boxH + 4} x2={cx} y2={laneTop + 30 + (i + 1) * (boxH + gap) - 4} />
                  )}
                </g>
              ))}
            </g>
          );
        })}
      </>
    ),
  };
}

function drawings(spec: DiagramSpec): { wide: Drawing; tall?: Drawing } {
  switch (spec.kind) {
    case "flow":
      return { wide: flowWide(spec), tall: flowTall(spec) };
    case "timeline":
      return { wide: timelineWide(spec), tall: timelineTall(spec) };
    case "stack":
      return { wide: stack(spec) };
    case "matrix":
      return { wide: matrix(spec) };
    case "funnel":
      return { wide: funnel(spec) };
    case "hub":
      return { wide: hub(spec) };
    case "cycle":
      return { wide: cycle(spec) };
    case "ladder":
      return { wide: ladderWide(spec), tall: ladderTall(spec) };
    case "bars":
      return { wide: bars(spec) };
    case "fork":
      return { wide: forkWide(spec), tall: forkTall(spec) };
  }
}

function Svg({ drawing, label, variant }: { drawing: Drawing; label: string; variant: "wide" | "tall" | "only" }) {
  return (
    <svg
      className={`dg__svg dg__svg--${variant}`}
      viewBox={`0 0 ${drawing.width} ${drawing.height}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      {drawing.body}
    </svg>
  );
}

/* Chains longer than this keep the vertical drawing up to a wider container (see .dg--long in CSS). */
const LONG_CHAIN = 5;

function isLong(spec: DiagramSpec) {
  const length =
    spec.kind === "flow" || spec.kind === "ladder" ? spec.steps.length : spec.kind === "timeline" ? spec.points.length : 0;
  return length > LONG_CHAIN;
}

/**
 * Draws a diagram spec as SVG. Flows and timelines carry a second, vertical drawing that
 * replaces the wide one in narrow containers (container query in CSS), so labels keep their size.
 */
export function Diagram({ spec, className = "" }: { spec: DiagramSpec; className?: string }) {
  const { wide, tall } = drawings(spec);
  return (
    <div className={`dg dg--${spec.kind}${isLong(spec) ? " dg--long" : ""}${spec.dark ? " dg--dark" : ""} ${className}`}>
      <Svg drawing={wide} label={spec.label} variant={tall ? "wide" : "only"} />
      {tall && <Svg drawing={tall} label={spec.label} variant="tall" />}
    </div>
  );
}
