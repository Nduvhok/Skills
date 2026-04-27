/**
 * CEIT Ecotone Topology Map — React Artifact Template
 *
 * REFERENCE IMPLEMENTATION. When generating a topology map artifact, follow
 * this structure closely but populate it with actual analysis data.
 *
 * Architecture: React component with inline SVG. Uses React state for
 * interactivity (hover tooltips, click-to-highlight) and SVG for precise
 * rendering of the constraint topology.
 *
 * Available imports in Claude.ai artifacts:
 *   import { useState, useCallback, useMemo } from "react"
 *   Tailwind CSS classes for layout
 *
 * Do NOT import D3, Recharts, or charting libs. Use raw SVG elements.
 *
 * Visual language:
 *   Closure nodes  = rounded rectangles with header bar (constraint profile)
 *   Ecotones       = connecting paths with state-based colouring
 *   Gε             = encoded as line weight (Low=2, Medium=4, High=6)
 *   State colours:
 *     S1 Dormant   = #9ca3af (muted grey)
 *     S2 Active    = #0d9488 (teal)
 *     S3 Saturated = #d97706 (amber)
 *     S4 Collapsed = #dc2626 (red)
 *   Protected boundaries = dashed red with shield icon
 */

import { useState, useCallback, useMemo } from "react";

// ============================================================
// 1. CONSTANTS — Source of truth: assets/style-constants.json
//    Values inlined because Claude artifacts cannot import JSON.
// ============================================================

const WIDTH = 1100;
const HEIGHT = 700;
const PAD = { top: 50, right: 40, bottom: 50, left: 40 };

const NODE_W = 200;
const NODE_HEADER_H = 30;
const NODE_BODY_H = 70;
const NODE_H = NODE_HEADER_H + NODE_BODY_H;
const NODE_R = 6;

const STATE_COLORS = {
  Dormant: "#9ca3af",
  Active: "#0d9488",
  Saturated: "#d97706",
  Collapsed: "#dc2626",
};

const STATE_GLOW = {
  Dormant: "rgba(156,163,175,0.15)",
  Active: "rgba(13,148,136,0.2)",
  Saturated: "rgba(217,119,6,0.15)",
  Collapsed: "rgba(220,38,38,0.1)",
};

const GE_WEIGHT = { Low: 2, Medium: 4, High: 6 };
const GE_OPACITY = { Low: 0.5, Medium: 0.7, High: 0.9 };

const COLORS = {
  nodeFill: "#f8fafc",
  nodeStroke: "#334155",
  nodeStrokeSelected: "#0d9488",
  headerBg: "#1e293b",
  headerText: "#f8fafc",
  bodyText: "#475569",
  dimLabel: "#64748b",
  protectedStroke: "#991b1b",
  tooltipBg: "#1e293b",
  tooltipText: "#f1f5f9",
  title: "#0f172a",
  subtitle: "#64748b",
  dimmedOpacity: 0.15,
};

const FONT = "'Segoe UI', system-ui, -apple-system, sans-serif";

// ============================================================
// 2. SAMPLE DATA — Replace with actual analysis data
//
//    nodes[]: { id, name, x, y, constraints: {s,c,r,p} }
//    ecotones[]: { id, name, from, to, state, Dε, Pε, τ, G∇, Gε,
//                  businessImplication, protected?, protectionReason? }
// ============================================================

const SAMPLE = {
  title: "TelecomCo Enterprise & Digital — Ecotone Topology",
  subtitle: "CEIT analysis: AI-enabled business opportunity boundaries",
  cmetLevel: "L1 with emerging L2 conditions",

  nodes: [
    {
      id: "sales",
      name: "Enterprise Sales",
      x: 80,
      y: 100,
      constraints: {
        s: "Decentralised account ownership",
        c: "Relationship-led selling",
        r: "Customer data protections",
        p: "Quarterly pipeline cadence",
      },
    },
    {
      id: "product",
      name: "Digital Product",
      x: 450,
      y: 100,
      constraints: {
        s: "Centralised product build",
        c: "Platform-led standardisation",
        r: "Product compliance",
        p: "Agile sprint cadence",
      },
    },
    {
      id: "compliance",
      name: "Risk & Compliance",
      x: 820,
      y: 100,
      constraints: {
        s: "Centralised governance",
        c: "Risk-first decision frame",
        r: "Privacy & explainability mandates",
        p: "Long sign-off cycles",
      },
    },
    {
      id: "platform",
      name: "Data & Platform",
      x: 450,
      y: 400,
      constraints: {
        s: "Shared data infrastructure",
        c: "Engineering reliability focus",
        r: "Data residency controls",
        p: "SLA-driven operations",
      },
    },
  ],

  ecotones: [
    {
      id: "e_sales_product",
      name: "Sales × Product",
      from: "sales",
      to: "product",
      state: "Active",
      Dε: "High",
      Pε: "Medium",
      τ: "Medium",
      "G∇": "High",
      Gε: "High",
      businessImplication:
        "Where customer-specific pain becomes scalable AI-enabled offers",
      protected: false,
    },
    {
      id: "e_product_compliance",
      name: "Product × Compliance",
      from: "product",
      to: "compliance",
      state: "Dormant",
      Dε: "Medium",
      Pε: "Low",
      τ: "High",
      "G∇": "High",
      Gε: "Medium",
      businessImplication:
        "Strong need exists but friction blocks safe innovation at pace",
      protected: false,
    },
    {
      id: "e_product_platform",
      name: "Product × Platform",
      from: "product",
      to: "platform",
      state: "Active",
      Dε: "High",
      Pε: "Medium",
      τ: "Medium",
      "G∇": "High",
      Gε: "High",
      businessImplication:
        "Enables reusable AI capability layers across the business",
      protected: false,
    },
  ],
};

// ============================================================
// 3. HELPERS
// ============================================================

function nodeCenter(node) {
  return { x: node.x + NODE_W / 2, y: node.y + NODE_H / 2 };
}

function ecotonePathD(fromNode, toNode) {
  const a = nodeCenter(fromNode);
  const b = nodeCenter(toNode);
  // Quadratic bezier — slight curve to avoid overlaps
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  // Perpendicular offset proportional to distance
  const offset = len * 0.08;
  const cx = mx + (-dy / len) * offset;
  const cy = my + (dx / len) * offset;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

function ecotoneMidpoint(fromNode, toNode) {
  const a = nodeCenter(fromNode);
  const b = nodeCenter(toNode);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const offset = len * 0.08;
  const mx = (a.x + b.x) / 2 + (-dy / len) * offset * 0.5;
  const my = (a.y + b.y) / 2 + (dx / len) * offset * 0.5;
  return { x: mx, y: my };
}

// ============================================================
// 4. MAIN COMPONENT
// ============================================================

export default function CEITTopologyMap() {
  const [hoveredEcotone, setHoveredEcotone] = useState(null);
  const [selectedEcotone, setSelectedEcotone] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const data = SAMPLE; // Replace with actual data

  const nodeMap = useMemo(() => {
    const m = {};
    data.nodes.forEach((n) => { m[n.id] = n; });
    return m;
  }, [data.nodes]);

  // Nodes connected to selected ecotone
  const highlightedNodes = useMemo(() => {
    if (!selectedEcotone) return null;
    const eco = data.ecotones.find((e) => e.id === selectedEcotone);
    if (!eco) return null;
    return new Set([eco.from, eco.to]);
  }, [selectedEcotone, data.ecotones]);

  const isNodeVisible = useCallback(
    (nodeId) => {
      if (!highlightedNodes) return true;
      return highlightedNodes.has(nodeId);
    },
    [highlightedNodes]
  );

  const isEcotoneVisible = useCallback(
    (ecoId) => {
      if (!selectedEcotone) return true;
      return ecoId === selectedEcotone;
    },
    [selectedEcotone]
  );

  const handleEcotoneHover = useCallback((e, eco) => {
    const svgRect = e.currentTarget.closest("svg").getBoundingClientRect();
    setHoveredEcotone(eco.id);
    setTooltipPos({
      x: e.clientX - svgRect.left,
      y: e.clientY - svgRect.top,
    });
  }, []);

  const hoveredEco = hoveredEcotone
    ? data.ecotones.find((e) => e.id === hoveredEcotone)
    : null;

  return (
    <div className="w-full max-w-5xl mx-auto p-4">
      {/* Title block */}
      <div className="mb-3">
        <h2 className="text-base font-semibold" style={{ color: COLORS.title }}>
          {data.title}
        </h2>
        {data.subtitle && (
          <p className="text-sm" style={{ color: COLORS.subtitle }}>
            {data.subtitle}
          </p>
        )}
        {data.cmetLevel && (
          <p className="text-xs mt-1" style={{ color: COLORS.dimLabel }}>
            Capability: {data.cmetLevel}
          </p>
        )}
      </div>

      {/* Topology SVG */}
      <div className="relative border border-gray-200 rounded bg-white">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto"
          style={{ fontFamily: FONT }}
          onClick={() => setSelectedEcotone(null)}
        >
          {/* --- Ecotone paths --- */}
          {data.ecotones.map((eco) => {
            const fromN = nodeMap[eco.from];
            const toN = nodeMap[eco.to];
            if (!fromN || !toN) return null;
            const visible = isEcotoneVisible(eco.id);
            const color = STATE_COLORS[eco.state] || STATE_COLORS.Dormant;
            const weight = GE_WEIGHT[eco.Gε] || 2;
            const opacity = visible
              ? GE_OPACITY[eco.Gε] || 0.5
              : COLORS.dimmedOpacity;

            return (
              <g key={eco.id}>
                {/* Glow effect for active/high-Gε */}
                {eco.Gε === "High" && visible && (
                  <path
                    d={ecotonePathD(fromN, toN)}
                    fill="none"
                    stroke={STATE_GLOW[eco.state] || STATE_GLOW.Active}
                    strokeWidth={weight + 8}
                    opacity={0.4}
                  />
                )}
                {/* Main path */}
                <path
                  d={ecotonePathD(fromN, toN)}
                  fill="none"
                  stroke={color}
                  strokeWidth={weight}
                  strokeDasharray={eco.protected ? "8 4" : "none"}
                  opacity={opacity}
                  style={{ transition: "opacity 0.2s", cursor: "pointer" }}
                  onMouseEnter={(e) => handleEcotoneHover(e, eco)}
                  onMouseLeave={() => setHoveredEcotone(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedEcotone((prev) =>
                      prev === eco.id ? null : eco.id
                    );
                  }}
                />
                {/* Invisible wider hit area */}
                <path
                  d={ecotonePathD(fromN, toN)}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={20}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={(e) => handleEcotoneHover(e, eco)}
                  onMouseLeave={() => setHoveredEcotone(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedEcotone((prev) =>
                      prev === eco.id ? null : eco.id
                    );
                  }}
                />
              </g>
            );
          })}

          {/* --- Ecotone labels at midpoints --- */}
          {data.ecotones.map((eco) => {
            const fromN = nodeMap[eco.from];
            const toN = nodeMap[eco.to];
            if (!fromN || !toN) return null;
            const mid = ecotoneMidpoint(fromN, toN);
            const visible = isEcotoneVisible(eco.id);
            const color = STATE_COLORS[eco.state] || STATE_COLORS.Dormant;

            return (
              <g
                key={`label-${eco.id}`}
                opacity={visible ? 1 : COLORS.dimmedOpacity}
                style={{ transition: "opacity 0.2s" }}
              >
                {/* State badge */}
                <rect
                  x={mid.x - 50}
                  y={mid.y - 10}
                  width={100}
                  height={20}
                  rx={10}
                  fill={color}
                  opacity={0.15}
                />
                <text
                  x={mid.x}
                  y={mid.y + 4}
                  textAnchor="middle"
                  fontSize={9}
                  fontWeight={600}
                  fill={color}
                >
                  {eco.name} · {eco.state} · Gε:{eco.Gε}
                </text>
              </g>
            );
          })}

          {/* --- Closure Nodes --- */}
          {data.nodes.map((node) => {
            const visible = isNodeVisible(node.id);
            const isConnected =
              selectedEcotone &&
              highlightedNodes &&
              highlightedNodes.has(node.id);

            return (
              <g
                key={node.id}
                opacity={visible ? 1 : COLORS.dimmedOpacity}
                style={{ transition: "opacity 0.2s" }}
              >
                {/* Node body */}
                <rect
                  x={node.x}
                  y={node.y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={NODE_R}
                  fill={COLORS.nodeFill}
                  stroke={isConnected ? COLORS.nodeStrokeSelected : COLORS.nodeStroke}
                  strokeWidth={isConnected ? 2 : 1}
                />
                {/* Header bar */}
                <rect
                  x={node.x}
                  y={node.y}
                  width={NODE_W}
                  height={NODE_HEADER_H}
                  rx={NODE_R}
                  fill={COLORS.headerBg}
                />
                {/* Square off bottom corners of header */}
                <rect
                  x={node.x}
                  y={node.y + NODE_HEADER_H - NODE_R}
                  width={NODE_W}
                  height={NODE_R}
                  fill={COLORS.headerBg}
                />
                {/* Node name */}
                <text
                  x={node.x + 10}
                  y={node.y + 19}
                  fontSize={12}
                  fontWeight={600}
                  fill={COLORS.headerText}
                >
                  {node.name}
                </text>
                {/* Constraint dimensions */}
                {node.constraints && (
                  <>
                    <text
                      x={node.x + 8}
                      y={node.y + NODE_HEADER_H + 14}
                      fontSize={9}
                      fill={COLORS.dimLabel}
                    >
                      <tspan fontWeight={600}>S:</tspan>{" "}
                      {node.constraints.s?.substring(0, 28)}
                    </text>
                    <text
                      x={node.x + 8}
                      y={node.y + NODE_HEADER_H + 28}
                      fontSize={9}
                      fill={COLORS.dimLabel}
                    >
                      <tspan fontWeight={600}>C:</tspan>{" "}
                      {node.constraints.c?.substring(0, 28)}
                    </text>
                    <text
                      x={node.x + 8}
                      y={node.y + NODE_HEADER_H + 42}
                      fontSize={9}
                      fill={COLORS.dimLabel}
                    >
                      <tspan fontWeight={600}>R:</tspan>{" "}
                      {node.constraints.r?.substring(0, 28)}
                    </text>
                    <text
                      x={node.x + 8}
                      y={node.y + NODE_HEADER_H + 56}
                      fontSize={9}
                      fill={COLORS.dimLabel}
                    >
                      <tspan fontWeight={600}>P:</tspan>{" "}
                      {node.constraints.p?.substring(0, 28)}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* --- Protected boundary markers --- */}
          {data.ecotones
            .filter((e) => e.protected)
            .map((eco) => {
              const fromN = nodeMap[eco.from];
              const toN = nodeMap[eco.to];
              if (!fromN || !toN) return null;
              const mid = ecotoneMidpoint(fromN, toN);
              return (
                <g key={`shield-${eco.id}`}>
                  <circle
                    cx={mid.x}
                    cy={mid.y - 18}
                    r={8}
                    fill="#991b1b"
                    opacity={0.15}
                  />
                  <text
                    x={mid.x}
                    y={mid.y - 14}
                    textAnchor="middle"
                    fontSize={10}
                    fill="#991b1b"
                  >
                    ⛨
                  </text>
                </g>
              );
            })}
        </svg>

        {/* --- Tooltip --- */}
        {hoveredEco && (
          <div
            className="absolute pointer-events-none z-10 px-3 py-2 rounded shadow-lg text-xs max-w-xs"
            style={{
              left: Math.min(tooltipPos.x + 16, WIDTH - 260),
              top: tooltipPos.y - 10,
              backgroundColor: COLORS.tooltipBg,
              color: COLORS.tooltipText,
            }}
          >
            <div className="font-semibold mb-1 text-sm">{hoveredEco.name}</div>
            <div className="flex gap-3 mb-1 opacity-80">
              <span
                className="inline-block px-1.5 py-0.5 rounded text-white"
                style={{
                  fontSize: 9,
                  backgroundColor:
                    STATE_COLORS[hoveredEco.state] || STATE_COLORS.Dormant,
                }}
              >
                {hoveredEco.state}
              </span>
              <span>Gε: {hoveredEco.Gε}</span>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 mb-1 opacity-80">
              <span>Dε: {hoveredEco.Dε}</span>
              <span>Pε: {hoveredEco.Pε}</span>
              <span>τ: {hoveredEco.τ}</span>
              <span>G∇: {hoveredEco["G∇"]}</span>
            </div>
            {hoveredEco.businessImplication && (
              <div className="opacity-90 leading-snug border-t border-gray-600 pt-1 mt-1">
                {hoveredEco.businessImplication}
              </div>
            )}
            {hoveredEco.protected && (
              <div className="text-red-300 mt-1 font-semibold">
                ⛨ Protected boundary
              </div>
            )}
          </div>
        )}
      </div>

      {/* --- Figure Legend --- */}
      <div className="mt-3 border border-gray-200 rounded p-3 bg-gray-50">
        <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
          Figure Legend
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-600">
          {/* Ecotone states */}
          {Object.entries(STATE_COLORS).map(([state, color]) => (
            <div key={state} className="flex items-center gap-1.5">
              <svg width="24" height="12" viewBox="0 0 24 12">
                <line
                  x1="2"
                  y1="6"
                  x2="22"
                  y2="6"
                  stroke={color}
                  strokeWidth={3}
                />
              </svg>
              <span>{state}</span>
            </div>
          ))}
          {/* Gε weight */}
          <div className="flex items-center gap-1.5">
            <svg width="60" height="12" viewBox="0 0 60 12">
              <line x1="2" y1="6" x2="16" y2="6" stroke="#666" strokeWidth={2} />
              <line x1="22" y1="6" x2="38" y2="6" stroke="#666" strokeWidth={4} />
              <line x1="44" y1="6" x2="58" y2="6" stroke="#666" strokeWidth={6} />
            </svg>
            <span>Gε: Low → High</span>
          </div>
          {/* Protected */}
          <div className="flex items-center gap-1.5">
            <svg width="24" height="12" viewBox="0 0 24 12">
              <line
                x1="2"
                y1="6"
                x2="22"
                y2="6"
                stroke="#991b1b"
                strokeWidth={2}
                strokeDasharray="4 3"
              />
            </svg>
            <span>Protected boundary</span>
          </div>
          {/* Node */}
          <div className="flex items-center gap-1.5">
            <svg width="20" height="16" viewBox="0 0 20 16">
              <rect
                x="1"
                y="1"
                width="18"
                height="14"
                rx="3"
                fill="#f8fafc"
                stroke="#334155"
                strokeWidth="1"
              />
              <rect x="1" y="1" width="18" height="6" rx="3" fill="#1e293b" />
            </svg>
            <span>Closure node (Ω)</span>
          </div>
        </div>
        <div className="text-xs text-gray-400 mt-2">
          S/C/R/P = Structural / Cognitive / Regulatory / Procedural constraint
          dimensions
        </div>
      </div>

      {/* Interaction hint */}
      <p className="text-xs text-gray-400 mt-2 italic">
        Hover over boundary lines for ecotone diagnostics. Click a boundary to
        highlight its parent closures. Click background to reset.
      </p>
    </div>
  );
}
