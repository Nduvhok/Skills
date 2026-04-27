/**
 * CEIT Ecotone Dashboard — React Artifact Template
 *
 * REFERENCE IMPLEMENTATION for comparing multiple ecotones side by side.
 * Use when the analysis identifies 4+ ecotones and executives need a
 * comparative view of generative potential, state, and opportunity class.
 *
 * Produces a ranked dashboard with:
 *   - Ecotones sorted by Gε (highest first)
 *   - Property radar/bar for each ecotone (Dε, Pε, τ, G∇)
 *   - State badge with colour coding
 *   - Opportunity class indicators
 *   - Click to expand detail panel
 *
 * Available imports in Claude.ai artifacts:
 *   import { useState, useMemo } from "react"
 *   Tailwind CSS classes for layout
 *
 * Do NOT import D3, Recharts, or charting libs. Use raw SVG.
 */

import { useState, useMemo } from "react";

// ============================================================
// 1. CONSTANTS
// ============================================================

const STATE_COLORS = {
  Dormant: { bg: "#f3f4f6", text: "#6b7280", bar: "#9ca3af" },
  Active: { bg: "#f0fdfa", text: "#0d9488", bar: "#0d9488" },
  Saturated: { bg: "#fffbeb", text: "#d97706", bar: "#d97706" },
  Collapsed: { bg: "#fef2f2", text: "#dc2626", bar: "#dc2626" },
};

const GE_RANK = { High: 3, Medium: 2, Low: 1, Unknown: 0 };
const SCORE_MAP = { Low: 1, Medium: 2, High: 3, Unknown: 0 };
const SCORE_LABELS = { 1: "Low", 2: "Med", 3: "High", 0: "?" };

const FONT = "'Segoe UI', system-ui, -apple-system, sans-serif";

// ============================================================
// 2. SAMPLE DATA — Replace with actual analysis data
// ============================================================

const SAMPLE_ECOTONES = [
  {
    id: "e1",
    name: "Sales × Product",
    between: ["Enterprise Sales", "Digital Product"],
    state: "Active",
    Dε: "High",
    Pε: "Medium",
    τ: "Medium",
    "G∇": "High",
    Gε: "High",
    businessImplication:
      "Customer-specific pain → scalable AI-enabled offers",
    opportunities: {
      core: 2,
      adjacent: 3,
      transgressive: 1,
      noGo: 1,
    },
    capabilityReq: "L1–L2",
    topOpportunity: "Industry-specific AI solution bundles",
    topRisk: "Full integration would collapse this productive boundary",
  },
  {
    id: "e2",
    name: "Product × Platform",
    between: ["Digital Product", "Data & Platform"],
    state: "Active",
    Dε: "High",
    Pε: "Medium",
    τ: "Medium",
    "G∇": "High",
    Gε: "High",
    businessImplication: "Reusable AI capability layers across the business",
    opportunities: {
      core: 3,
      adjacent: 2,
      transgressive: 1,
      noGo: 0,
    },
    capabilityReq: "L1–L2",
    topOpportunity: "Shared AI model serving infrastructure",
    topRisk: "Platform team capacity constraints",
  },
  {
    id: "e3",
    name: "Product × Compliance",
    between: ["Digital Product", "Risk & Compliance"],
    state: "Dormant",
    Dε: "Medium",
    Pε: "Low",
    τ: "High",
    "G∇": "High",
    Gε: "Medium",
    businessImplication:
      "Strong need exists but friction blocks safe innovation",
    opportunities: {
      core: 1,
      adjacent: 2,
      transgressive: 1,
      noGo: 2,
    },
    capabilityReq: "L2",
    topOpportunity: "Compliance-as-design embedded governance",
    topRisk: "Bridging audit independence (constitutive — no-go)",
  },
  {
    id: "e4",
    name: "Sales × Compliance",
    between: ["Enterprise Sales", "Risk & Compliance"],
    state: "Dormant",
    Dε: "Low",
    Pε: "Low",
    τ: "High",
    "G∇": "Medium",
    Gε: "Low",
    businessImplication:
      "Customer data obligations create protected boundary",
    opportunities: {
      core: 1,
      adjacent: 0,
      transgressive: 0,
      noGo: 2,
    },
    capabilityReq: "L1",
    topOpportunity: "Streamlined data access request workflow",
    topRisk: "Customer data segregation is constitutive",
  },
];

const SAMPLE_TITLE = "TelecomCo — Ecotone Generative Potential Dashboard";
const SAMPLE_CMET = "L1 with emerging L2 conditions";

// ============================================================
// 3. PROPERTY BAR COMPONENT
// ============================================================

function PropertyBar({ label, value, color }) {
  const numVal = SCORE_MAP[value] || 0;
  const maxW = 60;
  const barW = (numVal / 3) * maxW;

  return (
    <div className="flex items-center gap-1.5" style={{ fontSize: 10 }}>
      <span
        className="w-5 text-right font-semibold"
        style={{ color: "#64748b" }}
      >
        {label}
      </span>
      <svg width={maxW + 4} height={10} viewBox={`0 0 ${maxW + 4} 10`}>
        <rect x={2} y={2} width={maxW} height={6} rx={3} fill="#e2e8f0" />
        <rect
          x={2}
          y={2}
          width={barW}
          height={6}
          rx={3}
          fill={color}
          opacity={0.8}
        />
      </svg>
      <span style={{ color: "#94a3b8", fontSize: 9 }}>
        {SCORE_LABELS[numVal]}
      </span>
    </div>
  );
}

// ============================================================
// 4. OPPORTUNITY DOTS COMPONENT
// ============================================================

function OpportunityDots({ opportunities }) {
  const items = [
    { key: "core", label: "Core", color: "#64748b", count: opportunities.core },
    {
      key: "adjacent",
      label: "Adjacent",
      color: "#3b82f6",
      count: opportunities.adjacent,
    },
    {
      key: "transgressive",
      label: "Transgressive",
      color: "#8b5cf6",
      count: opportunities.transgressive,
    },
    {
      key: "noGo",
      label: "No-Go",
      color: "#dc2626",
      count: opportunities.noGo,
    },
  ];

  return (
    <div className="flex gap-3" style={{ fontSize: 9 }}>
      {items.map((item) => (
        <div key={item.key} className="flex items-center gap-1">
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span style={{ color: "#94a3b8" }}>
            {item.label}: {item.count}
          </span>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// 5. MAIN DASHBOARD COMPONENT
// ============================================================

export default function CEITEcotoneDashboard() {
  const [expandedId, setExpandedId] = useState(null);

  const sortedEcotones = useMemo(() => {
    return [...SAMPLE_ECOTONES].sort(
      (a, b) => (GE_RANK[b.Gε] || 0) - (GE_RANK[a.Gε] || 0)
    );
  }, []);

  return (
    <div
      className="w-full max-w-4xl mx-auto p-4"
      style={{ fontFamily: FONT }}
    >
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-800">
          {SAMPLE_TITLE}
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Capability: {SAMPLE_CMET} · Ecotones ranked by Generative Potential
          (Gε)
        </p>
      </div>

      {/* Ecotone cards */}
      <div className="space-y-2">
        {sortedEcotones.map((eco, idx) => {
          const stateStyle =
            STATE_COLORS[eco.state] || STATE_COLORS.Dormant;
          const isExpanded = expandedId === eco.id;

          return (
            <div
              key={eco.id}
              className="border border-gray-200 rounded-lg overflow-hidden"
              style={{
                backgroundColor: stateStyle.bg,
                transition: "all 0.2s",
              }}
            >
              {/* Main row */}
              <div
                className="flex items-start gap-4 px-4 py-3 cursor-pointer"
                onClick={() =>
                  setExpandedId((prev) => (prev === eco.id ? null : eco.id))
                }
              >
                {/* Rank badge */}
                <div
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white font-bold"
                  style={{
                    fontSize: 12,
                    backgroundColor: stateStyle.bar,
                    opacity: 0.9,
                  }}
                >
                  {idx + 1}
                </div>

                {/* Name and between */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-sm text-gray-800">
                      {eco.name}
                    </span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded font-semibold"
                      style={{
                        color: stateStyle.text,
                        backgroundColor: stateStyle.bar + "20",
                      }}
                    >
                      {eco.state}
                    </span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded font-bold"
                      style={{
                        color:
                          eco.Gε === "High"
                            ? "#0d9488"
                            : eco.Gε === "Medium"
                            ? "#d97706"
                            : "#9ca3af",
                        backgroundColor:
                          eco.Gε === "High"
                            ? "#0d948815"
                            : eco.Gε === "Medium"
                            ? "#d9770615"
                            : "#9ca3af15",
                      }}
                    >
                      Gε: {eco.Gε}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-1.5">
                    {eco.between[0]} ↔ {eco.between[1]}
                  </p>

                  {/* Property bars */}
                  <div className="flex gap-4">
                    <PropertyBar
                      label="Dε"
                      value={eco.Dε}
                      color={stateStyle.bar}
                    />
                    <PropertyBar
                      label="Pε"
                      value={eco.Pε}
                      color={stateStyle.bar}
                    />
                    <PropertyBar
                      label="τ"
                      value={eco.τ}
                      color={stateStyle.bar}
                    />
                    <PropertyBar
                      label="G∇"
                      value={eco["G∇"]}
                      color={stateStyle.bar}
                    />
                  </div>
                </div>

                {/* Expand arrow */}
                <div
                  className="flex-shrink-0 text-gray-400 mt-1"
                  style={{ fontSize: 14 }}
                >
                  {isExpanded ? "▲" : "▼"}
                </div>
              </div>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="px-4 pb-3 border-t border-gray-200 bg-white">
                  <div className="grid grid-cols-2 gap-4 pt-3">
                    <div>
                      <div
                        className="font-semibold text-gray-700 mb-1"
                        style={{ fontSize: 11 }}
                      >
                        Business Implication
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {eco.businessImplication}
                      </p>
                    </div>
                    <div>
                      <div
                        className="font-semibold text-gray-700 mb-1"
                        style={{ fontSize: 11 }}
                      >
                        Opportunities
                      </div>
                      <OpportunityDots opportunities={eco.opportunities} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-3 pt-2 border-t border-gray-100">
                    <div>
                      <div
                        className="font-semibold text-gray-700 mb-0.5"
                        style={{ fontSize: 10 }}
                      >
                        Top Opportunity
                      </div>
                      <p className="text-xs text-gray-600">
                        {eco.topOpportunity}
                      </p>
                    </div>
                    <div>
                      <div
                        className="font-semibold text-gray-700 mb-0.5"
                        style={{ fontSize: 10 }}
                      >
                        Key Risk
                      </div>
                      <p className="text-xs text-gray-600">{eco.topRisk}</p>
                    </div>
                    <div>
                      <div
                        className="font-semibold text-gray-700 mb-0.5"
                        style={{ fontSize: 10 }}
                      >
                        Capability Required
                      </div>
                      <p className="text-xs text-gray-600">
                        {eco.capabilityReq}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary legend */}
      <div className="mt-4 border border-gray-200 rounded p-3 bg-gray-50">
        <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
          Dashboard Legend
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-gray-600">
          {Object.entries(STATE_COLORS).map(([state, style]) => (
            <div key={state} className="flex items-center gap-1.5">
              <span
                className="inline-block w-3 h-3 rounded"
                style={{ backgroundColor: style.bar }}
              />
              <span>{state}</span>
            </div>
          ))}
          <span className="text-gray-300">|</span>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: "#64748b" }}
            />
            <span>Core</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: "#3b82f6" }}
            />
            <span>Adjacent</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: "#8b5cf6" }}
            />
            <span>Transgressive</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: "#dc2626" }}
            />
            <span>No-Go</span>
          </div>
        </div>
        <div className="text-xs text-gray-400 mt-1.5">
          Dε = Dimensionality · Pε = Permeability · τ = Interfacial Tension ·
          G∇ = Generative Gradient · Gε = Generative Potential
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-2 italic">
        Click any ecotone card to expand details. Sorted by Generative Potential
        (Gε), highest first.
      </p>
    </div>
  );
}
