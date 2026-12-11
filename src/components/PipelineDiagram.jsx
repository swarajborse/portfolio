import { useReducedMotion } from "framer-motion";

const NODE_HEIGHT = 82;

function getNodeWidth(node) {
  const labelWidth = node.label.length * 11.5 + 36;
  const subWidth = (node.sub ? node.sub.length : 0) * 7.8 + 36;
  return Math.max(188, Math.min(242, Math.max(labelWidth, subWidth)));
}

function getEdgePath(from, to) {
  const wFrom = getNodeWidth(from);
  const wTo = getNodeWidth(to);

  // If target drops significantly lower across multiple columns, sweep underneath cleanly
  if (to.y > from.y + 80 && to.x > from.x + 280) {
    const startX = from.x + wFrom / 2;
    const startY = from.y + NODE_HEIGHT;
    const endX = to.x;
    const endY = to.y + NODE_HEIGHT / 2;
    return `M ${startX} ${startY} C ${startX} ${endY}, ${endX - 90} ${endY}, ${endX} ${endY}`;
  }

  // Vertical / diagonal drop between stacked rows
  if (Math.abs(to.y - from.y) > 120) {
    const startX = from.x + wFrom / 2;
    const startY = from.y + NODE_HEIGHT;
    const endX = to.x + wTo / 2;
    const endY = to.y;
    const midY = (startY + endY) / 2;
    return `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;
  }

  // Standard left-to-right flow
  const startX = from.x + wFrom;
  const startY = from.y + NODE_HEIGHT / 2;
  const endX = to.x;
  const endY = to.y + NODE_HEIGHT / 2;
  const midX = (startX + endX) / 2;
  return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
}

export default function PipelineDiagram({ id, diagram, showCaption = true }) {
  const shouldReduceMotion = useReducedMotion();

  if (!diagram || !diagram.nodes || diagram.nodes.length === 0) {
    return null;
  }

  const nodeMap = Object.fromEntries(diagram.nodes.map((node) => [node.id, node]));

  return (
    <figure className="pipe w-full">
      <svg
        viewBox="0 0 1000 390"
        role="img"
        aria-label={`System architecture diagram: ${diagram.nodes
          .map((n) => n.label)
          .join(" to ")}`}
      >
        {diagram.edges.map(([fromId, toId], idx) => {
          const fromNode = nodeMap[fromId];
          const toNode = nodeMap[toId];
          if (!fromNode || !toNode) return null;
          const pathId = `${id}-edge-${idx}`;
          const d = getEdgePath(fromNode, toNode);
          return (
            <g key={pathId}>
              <path id={pathId} className="pipe-wire" d={d} />
              {!shouldReduceMotion &&
                [0, 1].map((packetIdx) => (
                  <circle
                    key={`${pathId}-p-${packetIdx}`}
                    className="pipe-packet"
                    r="5.5"
                  >
                    <animateMotion
                      dur="2.6s"
                      begin={`-${((idx * 0.4 + packetIdx * 1.3) % 2.6).toFixed(2)}s`}
                      repeatCount="indefinite"
                    >
                      <mpath href={`#${pathId}`} />
                    </animateMotion>
                  </circle>
                ))}
            </g>
          );
        })}

        {diagram.nodes.map((node) => {
          const width = getNodeWidth(node);
          const kind = node.kind || "step";
          return (
            <g
              key={node.id}
              className={`pipe-node pipe-node--${kind}`}
              transform={`translate(${node.x}, ${node.y})`}
            >
              <rect
                width={width}
                height={NODE_HEIGHT}
                rx={kind === "store" ? 36 : 12}
              />
              <text
                x={18}
                y={node.sub ? 33 : 46}
                className="pipe-label"
              >
                {node.label}
              </text>
              {node.sub && (
                <text x={18} y={58} className="pipe-sub">
                  {node.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {showCaption && diagram.caption && (
        <figcaption className="font-mono-tech mt-3 text-xs leading-relaxed opacity-75">
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  );
}
