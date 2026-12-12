import { communityMetrics, links, type CommunityMetric } from "../config";
import { useCounter } from "../hooks/useMotion";
import { Arrow, SmartLink, cssVars } from "./ui";

const NODES: ReadonlyArray<readonly [number, number, number]> = [
  [240, 180, 10],
  [120, 90, 6],
  [350, 70, 5],
  [400, 190, 7],
  [330, 300, 6],
  [150, 290, 5],
  [70, 200, 5],
  [210, 60, 4],
  [300, 130, 4],
  [110, 160, 4],
  [420, 100, 4],
  [390, 300, 4],
  [40, 110, 4],
];

const EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 7], [2, 7], [2, 10], [3, 10], [3, 11], [4, 11],
  [5, 9], [6, 9], [1, 9], [0, 8], [8, 2], [5, 12], [6, 12],
];

const PULSES: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
];

function MetricCard({ metric, index }: { metric: CommunityMetric; index: number }): React.JSX.Element {
  const value = useCounter(metric.value);
  return (
    <li className="metric" data-reveal style={cssVars({ "--d": `${index * 90}ms` })}>
      {metric.value !== null && (
        <span className="metric-value">
          {value}
          {metric.suffix ?? ""}
        </span>
      )}
        <span className="metric-label">{metric.label}</span>
      <p>{metric.description}</p>
    </li>
  );
}

export default function Community(): React.JSX.Element {
  return (
    <section id="community" className="section community" aria-labelledby="community-title">
      <div className="container">
        <div className="community-grid">
          <div className="community-visual" data-reveal="left" aria-hidden="true">
            <svg className="network" viewBox="0 0 480 360" focusable="false">
              <defs>
                <radialGradient id="node-glow">
                  <stop offset="0" stopColor="#A855F7" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="pulse-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#3B82F6" />
                  <stop offset="1" stopColor="#D8CCFF" />
                </linearGradient>
              </defs>
              {EDGES.map(([a, b]) => (
                <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke="rgba(216,204,255,0.14)" />
              ))}
              {PULSES.map(([a, b], index) => (
                <line
                  key={`p-${a}-${b}`}
                  className="pulse"
                  x1={NODES[a][0]}
                  y1={NODES[a][1]}
                  x2={NODES[b][0]}
                  y2={NODES[b][1]}
                  pathLength={100}
                  stroke="url(#pulse-grad)"
                  strokeWidth="1.5"
                  strokeDasharray="14 86"
                  strokeLinecap="round"
                  style={{ animationDelay: `${index * 0.7}s` }}
                />
              ))}
              {NODES.map(([x, y, r], index) => (
                <g key={index} className="node" style={{ animationDelay: `${-index * 0.9}s`, animationDuration: `${6 + (index % 4)}s` }}>
                  <circle cx={x} cy={y} r={r * 3.2} fill="url(#node-glow)" />
                  <circle cx={x} cy={y} r={r} fill={index === 0 ? "#F5F3FF" : "#C4B5FD"} />
                  <circle cx={x} cy={y} r={r + 3} fill="none" stroke="rgba(216,204,255,0.35)" />
                </g>
              ))}
            </svg>
          </div>

          <div className="community-copy">
            <p className="eyebrow" data-reveal="fade">
              People make the difference
            </p>
            <h2 id="community-title" className="section-title" data-reveal style={cssVars({ "--d": "100ms" })}>
              Built around people. <span className="grad">Driven by possibilities.</span>
            </h2>
            <p className="section-lede" data-reveal style={cssVars({ "--d": "200ms" })}>
              Forge Digital is growing a global community of curious individuals — learners, creators and thinkers who
              practise together, share what they learn and challenge each other to communicate with clarity and
              confidence.
            </p>
            <div data-reveal="fade" style={cssVars({ "--d": "300ms" })}>
              <SmartLink className="btn btn-ghost" href={links.joinCommunity} fallback="#pricing">
                Become part of the community <Arrow />
              </SmartLink>
            </div>
          </div>
        </div>

        <ul className="metrics" aria-label="Community highlights">
          {communityMetrics.map((metric, index) => (
            <MetricCard key={metric.label} metric={metric} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
