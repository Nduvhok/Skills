/**
 * Wardley Map React Artifact Template
 *
 * This is a REFERENCE IMPLEMENTATION. When generating a Wardley Map artifact,
 * follow this structure closely but populate it with the actual map data.
 *
 * Architecture: React component with inline SVG. Claude produces better output
 * with React than raw SVG. The <svg> lives inside React, getting React's state
 * management for interactivity and SVG's precision for drawing.
 *
 * Available imports in Claude.ai artifacts:
 *   import { useState, useCallback, useMemo } from "react"
 *   Tailwind CSS classes for layout
 *   lucide-react for icons (optional)
 *
 * Do NOT import D3, Recharts, or charting libs. Use raw SVG elements.
 */

import { useState, useCallback, useMemo } from "react";

// ============================================================
// 1. CONSTANTS — Use these exact values for visual consistency
// Source of truth: assets/style-constants.json
// Values are inlined here because Claude artifacts cannot import JSON files.
// ============================================================

const WIDTH = 1100;
const HEIGHT = 780;
const PADDING = { top: 55, right: 30, bottom: 95, left: 70 };

const COLORS = {
  background: "#ffffff",
  stageFills: ["#fef9f0", "#fefcf7", "#f7faf7", "#f0f6fe"],
  gridLine: "#e2e2e2",
  axisLine: "#555555",
  axisLabel: "#666666",
  stageLabel: "#888888",
  componentFill: "#ffffff",
  componentStroke: "#333333",
  componentStrokeSelected: "#1a73e8",
  dependencyLine: "#aaaaaa",
  evolutionArrow: "#d94040",
  inertiaBar: "#333333",
  pipelineFill: "rgba(180,180,180,0.12)",
  pipelineStroke: "#bbbbbb",
  tooltipBg: "#1a1a2e",
  tooltipText: "#f0f0f0",
  legendBorder: "#dddddd",
  title: "#1a1a1a",
  labelText: "#222222",
  dimmedOpacity: 0.15
};

const FONTS = {
  title: "16px 'Segoe UI', system-ui, -apple-system, sans-serif",
  axisLabel: "12px 'Segoe UI', system-ui, sans-serif",
  stageLabel: "11px 'Segoe UI', system-ui, sans-serif",
  componentLabel: "11px 'Segoe UI', system-ui, sans-serif",
  tooltip: "12px 'Segoe UI', system-ui, sans-serif",
  legend: "10px 'Segoe UI', system-ui, sans-serif"
};

// Visual column dividers — equal quarters per standard OWM/tooling convention.
// Note: classification ranges in SKILL.md use unequal boundaries (0.17, 0.39, 0.69)
// which is semantically correct per Wardley's framework. The visual columns are
// approximate zones, not precise classification boundaries.
const STAGE_BOUNDARIES = [0.25, 0.50, 0.75];
const STAGE_LABELS = ["Genesis", "Custom-Built", "Product (+Rental)", "Commodity (+Utility)"];

// ============================================================
// 2. COORDINATE MAPPING
// ============================================================

function toSvgX(maturity) {
  return PADDING.left + maturity * (WIDTH - PADDING.left - PADDING.right);
}

function toSvgY(visibility) {
  // Invert: high visibility = top of map = low SVG y
  return PADDING.top + (1 - visibility) * (HEIGHT - PADDING.top - PADDING.bottom);
}

// ============================================================
// 3. SAMPLE DATA — Replace with actual map data
//    Each component: { id, name, visibility, maturity, stage,
//    rationale, inertia?, evolveTo?, labelOffset? }
//    Each link: { from (id), to (id) }
//    Each evolution: { componentId, toMaturity }
// ============================================================

const SAMPLE_MAP = {
  title: "Tea Shop",
  purpose: "Strategic analysis of a tea shop value chain",
  components: [
    { id: "customer", name: "Customer", visibility: 0.97, maturity: 0.50, stage: "Product", rationale: "The end customer whose need for a cup of tea drives the entire value chain.", isAnchor: true },
    { id: "cup-of-tea", name: "Cup of Tea", visibility: 0.79, maturity: 0.61, stage: "Product", rationale: "Well-understood product. Standard preparation methods. Customer expectations are clear and consistent." },
    { id: "tea", name: "Tea", visibility: 0.63, maturity: 0.81, stage: "Commodity", rationale: "Globally traded commodity. Multiple suppliers. Standardized grading. Price-driven purchasing." },
    { id: "hot-water", name: "Hot Water", visibility: 0.52, maturity: 0.52, stage: "Product", rationale: "Well-understood process. Standard equipment available. No significant variation between providers." },
    { id: "water", name: "Water", visibility: 0.38, maturity: 0.82, stage: "Commodity", rationale: "Utility service. Ubiquitous availability. Completely standardised. Invisible to end customer." },
    { id: "kettle", name: "Kettle", visibility: 0.43, maturity: 0.35, stage: "Custom-Built", rationale: "Currently using a bespoke/manual approach. Multiple product alternatives exist on the market, indicating evolution pressure.", inertia: true },
    { id: "power", name: "Power", visibility: 0.10, maturity: 0.70, stage: "Commodity", rationale: "Utility service. Completely standardised. Pay-per-use. Invisible infrastructure." }
  ],
  links: [
    { from: "customer", to: "cup-of-tea" },
    { from: "cup-of-tea", to: "tea" },
    { from: "cup-of-tea", to: "hot-water" },
    { from: "hot-water", to: "water" },
    { from: "hot-water", to: "kettle" },
    { from: "kettle", to: "power" }
  ],
  evolutions: [
    { componentId: "kettle", toMaturity: 0.62 }
  ],
  annotations: [
    { id: 1, text: "Opportunity: upgrade to electric kettle (Product stage)", x: 0.50, y: 0.55 }
  ]
};

// ============================================================
// 4. HELPER: Dependency chain finder
// ============================================================

function findDependencyChain(componentId, links, direction = "both") {
  const connected = new Set([componentId]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const link of links) {
      if (direction !== "downstream" && connected.has(link.to) && !connected.has(link.from)) {
        connected.add(link.from);
        changed = true;
      }
      if (direction !== "upstream" && connected.has(link.from) && !connected.has(link.to)) {
        connected.add(link.to);
        changed = true;
      }
    }
  }
  return connected;
}

// ============================================================
// 5. HELPER: Label offset to reduce overlaps
// ============================================================

function computeLabelOffsets(components) {
  const offsets = {};
  const positions = components.map(c => ({
    id: c.id,
    sx: toSvgX(c.maturity),
    sy: toSvgY(c.visibility)
  }));

  for (const comp of components) {
    let dx = 10;
    let dy = -12;
    const sx = toSvgX(comp.maturity);
    const sy = toSvgY(comp.visibility);

    // Check for nearby components and adjust
    for (const other of positions) {
      if (other.id === comp.id) continue;
      const distX = Math.abs(sx - other.sx);
      const distY = Math.abs(sy - other.sy);
      if (distX < 70 && distY < 25) {
        // Too close — offset label downward instead
        if (sy <= other.sy) {
          dy = -14;
        } else {
          dy = 16;
        }
      }
    }

    // Keep labels within SVG bounds
    if (sx + dx + comp.name.length * 6 > WIDTH - PADDING.right) {
      dx = -(comp.name.length * 6 + 10);
    }
    if (sy + dy < PADDING.top + 10) {
      dy = 14;
    }

    offsets[comp.id] = comp.labelOffset || { dx, dy };
  }
  return offsets;
}

// ============================================================
// 6. MAIN COMPONENT
// ============================================================

export default function WardleyMap() {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const map = SAMPLE_MAP; // Replace with actual data

  const labelOffsets = useMemo(
    () => computeLabelOffsets(map.components),
    [map.components]
  );

  const selectedChain = useMemo(() => {
    if (!selectedId) return null;
    return findDependencyChain(selectedId, map.links);
  }, [selectedId, map.links]);

  const componentMap = useMemo(() => {
    const m = {};
    map.components.forEach(c => { m[c.id] = c; });
    return m;
  }, [map.components]);

  const isVisible = useCallback((id) => {
    if (!selectedChain) return true;
    return selectedChain.has(id);
  }, [selectedChain]);

  const isLinkVisible = useCallback((link) => {
    if (!selectedChain) return true;
    return selectedChain.has(link.from) && selectedChain.has(link.to);
  }, [selectedChain]);

  const handleComponentHover = useCallback((e, comp) => {
    const svgRect = e.currentTarget.closest("svg").getBoundingClientRect();
    const x = e.clientX - svgRect.left;
    const y = e.clientY - svgRect.top;
    setHoveredId(comp.id);
    setTooltipPos({ x, y });
  }, []);

  const hoveredComp = hoveredId ? componentMap[hoveredId] : null;

  // --- Bezier curve for dependency lines ---
  function dependencyPath(fromComp, toComp) {
    const x1 = toSvgX(fromComp.maturity);
    const y1 = toSvgY(fromComp.visibility);
    const x2 = toSvgX(toComp.maturity);
    const y2 = toSvgY(toComp.visibility);
    const midY = (y1 + y2) / 2;
    // Slight horizontal offset for curves to reduce overlapping straight lines
    const curveOffset = Math.abs(x1 - x2) < 20 ? 15 : 0;
    return `M ${x1} ${y1} Q ${(x1 + x2) / 2 + curveOffset} ${midY} ${x2} ${y2}`;
  }

  return (
    <div className="w-full max-w-5xl mx-auto p-4">
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-800 mb-1">{map.title}</h2>
      {map.purpose && (
        <p className="text-sm text-gray-500 mb-3">{map.purpose}</p>
      )}

      {/* Map SVG */}
      <div className="relative border border-gray-200 rounded bg-white">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto"
          style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif" }}
          onClick={() => setSelectedId(null)}
        >
          {/* --- Layer 1: Stage column fills --- */}
          {STAGE_LABELS.map((_, i) => {
            const x0 = toSvgX(i === 0 ? 0 : STAGE_BOUNDARIES[i - 1]);
            const x1 = toSvgX(i < STAGE_BOUNDARIES.length ? STAGE_BOUNDARIES[i] : 1);
            return (
              <rect
                key={`stage-bg-${i}`}
                x={x0} y={PADDING.top}
                width={x1 - x0}
                height={HEIGHT - PADDING.top - PADDING.bottom}
                fill={COLORS.stageFills[i]}
              />
            );
          })}

          {/* --- Layer 2: Grid lines at stage boundaries --- */}
          {STAGE_BOUNDARIES.map((b, i) => (
            <line
              key={`grid-${i}`}
              x1={toSvgX(b)} y1={PADDING.top}
              x2={toSvgX(b)} y2={HEIGHT - PADDING.bottom}
              stroke={COLORS.gridLine}
              strokeDasharray="6 4"
              strokeWidth={1}
            />
          ))}

          {/* --- Layer 3: Axes --- */}
          {/* Y-axis */}
          <line
            x1={PADDING.left} y1={PADDING.top}
            x2={PADDING.left} y2={HEIGHT - PADDING.bottom}
            stroke={COLORS.axisLine} strokeWidth={1.5}
          />
          <text x={PADDING.left - 10} y={PADDING.top - 8} textAnchor="middle"
            fontSize={11} fill={COLORS.axisLabel} fontWeight={500}>
            Visible
          </text>
          <text x={PADDING.left - 10} y={HEIGHT - PADDING.bottom + 18} textAnchor="middle"
            fontSize={11} fill={COLORS.axisLabel} fontWeight={500}>
            Invisible
          </text>
          {/* Y-axis label (rotated) */}
          <text
            transform={`rotate(-90, ${18}, ${(PADDING.top + HEIGHT - PADDING.bottom) / 2})`}
            x={18} y={(PADDING.top + HEIGHT - PADDING.bottom) / 2}
            textAnchor="middle" fontSize={12} fill={COLORS.axisLabel} fontWeight={600}
          >
            Value Chain
          </text>

          {/* X-axis */}
          <line
            x1={PADDING.left} y1={HEIGHT - PADDING.bottom}
            x2={WIDTH - PADDING.right} y2={HEIGHT - PADDING.bottom}
            stroke={COLORS.axisLine} strokeWidth={1.5}
          />
          {/* Stage labels on x-axis */}
          {STAGE_LABELS.map((label, i) => {
            const xStart = i === 0 ? 0 : STAGE_BOUNDARIES[i - 1];
            const xEnd = i < STAGE_BOUNDARIES.length ? STAGE_BOUNDARIES[i] : 1;
            const cx = toSvgX((xStart + xEnd) / 2);
            return (
              <text key={`stage-label-${i}`}
                x={cx} y={HEIGHT - PADDING.bottom + 20}
                textAnchor="middle" fontSize={11}
                fill={COLORS.stageLabel} fontWeight={500}
              >
                {label}
              </text>
            );
          })}
          {/* X-axis label */}
          <text
            x={(PADDING.left + WIDTH - PADDING.right) / 2}
            y={HEIGHT - PADDING.bottom + 38}
            textAnchor="middle" fontSize={12} fill={COLORS.axisLabel} fontWeight={600}
          >
            Evolution
          </text>

          {/* --- Layer 4: Pipeline rectangles --- */}
          {(map.pipelines || []).map((pipe, i) => {
            const comp = map.components.find(c => c.name === pipe.name);
            if (!comp || pipe.minMaturity == null) return null;
            const x1 = toSvgX(pipe.minMaturity);
            const x2 = toSvgX(pipe.maxMaturity);
            const y = toSvgY(comp.visibility);
            return (
              <rect key={`pipe-${i}`}
                x={x1} y={y - 12} width={x2 - x1} height={24}
                fill={COLORS.pipelineFill} stroke={COLORS.pipelineStroke}
                strokeWidth={1} rx={4} />
            );
          })}

          {/* --- Layer 5: Dependency lines --- */}
          <defs>
            <marker id="evo-arrow" viewBox="0 0 10 10"
              refX={9} refY={5} markerWidth={6} markerHeight={6}
              orient="auto-start-reverse" fill={COLORS.evolutionArrow}>
              <path d="M 0 0 L 10 5 L 0 10 z" />
            </marker>
          </defs>

          {map.links.map((link, i) => {
            const from = componentMap[link.from];
            const to = componentMap[link.to];
            if (!from || !to) return null;
            const visible = isLinkVisible(link);
            return (
              <path
                key={`link-${i}`}
                d={dependencyPath(from, to)}
                fill="none"
                stroke={COLORS.dependencyLine}
                strokeWidth={1.5}
                opacity={visible ? 0.7 : COLORS.dimmedOpacity}
                style={{ transition: "opacity 0.2s" }}
              />
            );
          })}

          {/* --- Layer 6: Evolution arrows --- */}
          {map.evolutions.map((evo, i) => {
            const comp = componentMap[evo.componentId];
            if (!comp) return null;
            const x1 = toSvgX(comp.maturity);
            const x2 = toSvgX(evo.toMaturity);
            const y = toSvgY(comp.visibility);
            const visible = isVisible(comp.id);
            return (
              <line
                key={`evo-${i}`}
                x1={x1 + 8} y1={y}
                x2={x2 - 4} y2={y}
                stroke={COLORS.evolutionArrow}
                strokeWidth={2}
                strokeDasharray="6 3"
                markerEnd="url(#evo-arrow)"
                opacity={visible ? 0.9 : COLORS.dimmedOpacity}
                style={{ transition: "opacity 0.2s" }}
              />
            );
          })}

          {/* --- Layer 7: Inertia markers --- */}
          {map.components.filter(c => c.inertia).map(comp => {
            const x = toSvgX(comp.maturity);
            const y = toSvgY(comp.visibility);
            const visible = isVisible(comp.id);
            return (
              <g key={`inertia-${comp.id}`}
                opacity={visible ? 1 : COLORS.dimmedOpacity}
                style={{ transition: "opacity 0.2s" }}>
                <rect x={x + 9} y={y - 8} width={4} height={16}
                  fill={COLORS.inertiaBar} rx={1} />
                <rect x={x + 15} y={y - 8} width={4} height={16}
                  fill={COLORS.inertiaBar} rx={1} />
              </g>
            );
          })}

          {/* --- Layer 8: Components --- */}
          {map.components.map(comp => {
            const cx = toSvgX(comp.maturity);
            const cy = toSvgY(comp.visibility);
            const isSelected = selectedId === comp.id;
            const isHovered = hoveredId === comp.id;
            const visible = isVisible(comp.id);
            const offset = labelOffsets[comp.id] || { dx: 10, dy: -12 };

            return (
              <g key={comp.id}
                opacity={visible ? 1 : COLORS.dimmedOpacity}
                style={{ transition: "opacity 0.2s", cursor: "pointer" }}
                onMouseEnter={(e) => handleComponentHover(e, comp)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId(prev => prev === comp.id ? null : comp.id);
                }}
              >
                <circle
                  cx={cx} cy={cy}
                  r={comp.isAnchor ? 8 : 6}
                  fill={COLORS.componentFill}
                  stroke={isSelected || isHovered ? COLORS.componentStrokeSelected : COLORS.componentStroke}
                  strokeWidth={isSelected ? 2.5 : isHovered ? 2.5 : 1.8}
                />
                {comp.isAnchor && (
                  <circle cx={cx} cy={cy} r={3}
                    fill={COLORS.componentStroke} />
                )}
                <text
                  x={cx + offset.dx}
                  y={cy + offset.dy}
                  fontSize={11}
                  fontWeight={isSelected || isHovered ? 600 : 500}
                  fill={COLORS.labelText}
                >
                  {comp.name}
                </text>
              </g>
            );
          })}

          {/* --- Layer 9: Annotations --- */}
          {(map.annotations || []).map(ann => {
            const ax = toSvgX(ann.x);
            const ay = toSvgY(ann.y);
            return (
              <g key={`ann-${ann.id}`}>
                <circle cx={ax} cy={ay} r={10}
                  fill="#3b82f6" opacity={0.15} />
                <text x={ax} y={ay + 4}
                  textAnchor="middle" fontSize={10}
                  fontWeight={700} fill="#3b82f6">
                  {ann.id}
                </text>
              </g>
            );
          })}

          {/* --- Layer 10: Notes --- */}
          {(map.notes || []).map((note, i) => (
            <text key={`note-${i}`}
              x={toSvgX(note.x)} y={toSvgY(note.y)}
              fontSize={10} fill="#666" fontStyle="italic">
              {note.text}
            </text>
          ))}
        </svg>

        {/* --- Tooltip --- */}
        {hoveredComp && (
          <div
            className="absolute pointer-events-none z-10 px-3 py-2 rounded shadow-lg text-xs max-w-xs"
            style={{
              left: tooltipPos.x + 16,
              top: tooltipPos.y - 10,
              backgroundColor: COLORS.tooltipBg,
              color: COLORS.tooltipText,
            }}
          >
            <div className="font-semibold mb-1">{hoveredComp.name}</div>
            <div className="opacity-80 mb-1">
              Stage: {hoveredComp.stage} &nbsp;|&nbsp; Position: [{hoveredComp.visibility.toFixed(2)}, {hoveredComp.maturity.toFixed(2)}]
            </div>
            <div className="opacity-90 leading-snug">{hoveredComp.rationale}</div>
          </div>
        )}
      </div>

      {/* --- Figure Legend --- */}
      <div className="mt-3 border border-gray-200 rounded p-3 bg-gray-50">
        <div className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
          Figure Legend
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-600">
          <div className="flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <circle cx="8" cy="8" r="5" fill="white" stroke="#333" strokeWidth="1.5"/>
            </svg>
            <span>Component</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <circle cx="8" cy="8" r="6" fill="white" stroke="#333" strokeWidth="1.5"/>
              <circle cx="8" cy="8" r="2.5" fill="#333"/>
            </svg>
            <span>User / Anchor</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="20" height="16" viewBox="0 0 20 16">
              <line x1="2" y1="8" x2="18" y2="8" stroke="#aaa" strokeWidth="1.5"/>
            </svg>
            <span>Dependency</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="24" height="16" viewBox="0 0 24 16">
              <line x1="2" y1="8" x2="18" y2="8" stroke="#d94040" strokeWidth="2" strokeDasharray="5 3"/>
              <polygon points="18,4 24,8 18,12" fill="#d94040"/>
            </svg>
            <span>Evolution (predicted movement)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <rect x="4" y="2" width="3" height="12" fill="#333" rx="1"/>
              <rect x="9" y="2" width="3" height="12" fill="#333" rx="1"/>
            </svg>
            <span>Inertia (resistance to change)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="30" height="16" viewBox="0 0 30 16">
              <rect x="2" y="4" width="26" height="8" fill="rgba(180,180,180,0.15)" stroke="#bbb" strokeWidth="1" rx="3"/>
            </svg>
            <span>Pipeline</span>
          </div>
        </div>
        <div className="flex gap-0 mt-2 text-xs">
          {STAGE_LABELS.map((label, i) => (
            <div key={i} className="flex-1 text-center py-1 border-r last:border-r-0 border-gray-200"
              style={{ backgroundColor: COLORS.stageFills[i] }}>
              <span className="text-gray-500 font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* --- Annotation notes (if any) --- */}
      {map.annotations && map.annotations.length > 0 && (
        <div className="mt-2 text-xs text-gray-500">
          {map.annotations.map(ann => (
            <div key={ann.id} className="flex gap-2">
              <span className="font-semibold text-blue-500">[{ann.id}]</span>
              <span>{ann.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* --- Click instruction --- */}
      <p className="text-xs text-gray-400 mt-2 italic">
        Hover over components for details. Click a component to highlight its dependency chain. Click the background to reset.
      </p>
    </div>
  );
}
