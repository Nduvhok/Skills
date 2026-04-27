// APCNT Constraint Topology Map — Reference Template
// Replace placeholder values with real diagnostic scores before delivering

import { useState } from "react";

const COLORS = {
  healthy: "#22c55e",
  warning: "#f59e0b",
  alert: "#ef4444",
  critical: "#7f1d1d",
  brand: "#1A3E5C",
  light: "#EEF4FA",
};

function Gauge({ label, value, max = 5, reverse = false }) {
  const pct = (value / max) * 100;
  const color = reverse
    ? value <= 2 ? COLORS.healthy : value <= 3 ? COLORS.warning : COLORS.alert
    : value >= 4 ? COLORS.healthy : value >= 3 ? COLORS.warning : COLORS.alert;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-center">{label}</div>
      <div className="w-24 h-24 relative flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="12" />
          <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="12"
            strokeDasharray={`${2.51 * pct} ${251 - 2.51 * pct}`} strokeLinecap="round" />
        </svg>
        <span className="absolute text-2xl font-bold" style={{ color }}>{value}</span>
      </div>
      <div className="text-xs text-gray-400">/ {max}</div>
    </div>
  );
}

function StatusBadge({ label, state }) {
  const colors = {
    Healthy: "bg-green-100 text-green-800",
    Trajectory: "bg-yellow-100 text-yellow-800",
    Threshold: "bg-orange-100 text-orange-800",
    Closed: "bg-red-100 text-red-800",
    Active: "bg-red-100 text-red-800",
    Latent: "bg-yellow-100 text-yellow-800",
    Inactive: "bg-gray-100 text-gray-500",
    Risk: "bg-orange-100 text-orange-800",
    Clear: "bg-green-100 text-green-800",
  };
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-sm text-gray-700">{label}</span>
      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[state] || "bg-gray-100 text-gray-600"}`}>
        {state}
      </span>
    </div>
  );
}

// ─── REPLACE THESE VALUES WITH REAL DIAGNOSTIC SCORES ────────────────────────
const DATA = {
  firm: "FIRM NAME",
  date: "April 2026",
  cpi: 3,           // 1–5 (higher = more permeable)
  eecc: 2,          // 1–5 (LOWER = better for simultaneous explore/exploit)
  aptDensity: 2,    // 1–5
  aptCurvature: "Skewed",       // "Uniform" | "Skewed" | "Severely Skewed"
  aptCoherence: "High",         // "Low" | "Moderate" | "High" | "Very High"
  aptProfile: "Constrained Topology",
  alitsState: "Trajectory",     // "Healthy" | "Trajectory" | "Threshold" | "Closed"
  evqr: 3.2,        // ratio (< 2 healthy; > 5 paralysis)
  governanceArchetype: "Structural Ambidexterity Required",
  propositions: {
    P1: "Active",
    P2: "Latent",
    P3: "Latent",
    P4: "Active",
    P5: "Inactive",
    P6: "Inactive",
  },
  quadrants: [
    // Each entry: { label, x: 1–5 structural distance, y: 1–5 value, size: 1–3 }
    { label: "Core Platform Variants", x: 1.2, y: 4.1, size: 3 },
    { label: "Adjacent Market Entry", x: 2.4, y: 3.5, size: 2 },
    { label: "LLM-Assisted Scenario Work", x: 1.8, y: 2.1, size: 2 },
    { label: "New Technology Platform", x: 4.2, y: 4.8, size: 1 },
  ],
  topInterventions: [
    "Initiate constraint modularisation programme (P4): separate R&D constraint regime from core operations within 6 months.",
    "Reduce EECC by restructuring shared resource pools — move from contextual to structural ambidexterity governance immediately.",
    "Rebalance portfolio: increase investment in Quadrant 1 (Core Platform Variants); deprioritise Quadrant 3 LLM-assisted work until evaluation capacity grows.",
    "Monitor ALITS monthly; if CPI declines >15% over next two quarters, escalate to architectural redesign (P5 preparation).",
  ],
};
// ─────────────────────────────────────────────────────────────────────────────

export default function APCNTMap() {
  const [activeTab, setActiveTab] = useState("overview");
  const alitsColor = {
    Healthy: COLORS.healthy, Trajectory: COLORS.warning,
    Threshold: "#f97316", Closed: COLORS.critical,
  }[DATA.alitsState] || COLORS.warning;

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="rounded-xl p-5 mb-4 text-white" style={{ background: COLORS.brand }}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest opacity-70 mb-1">APCNT Constraint Topology Map</div>
              <div className="text-2xl font-bold">{DATA.firm}</div>
              <div className="text-sm opacity-80 mt-1">{DATA.date} · Adjacent Possible Constraint Navigation Theory</div>
            </div>
            <div className="text-right">
              <div className="text-xs opacity-70 mb-1">ALI State</div>
              <div className="text-xl font-bold px-3 py-1 rounded-full" style={{ background: alitsColor }}>
                {DATA.alitsState}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {["overview", "propositions", "portfolio", "actions"].map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${activeTab === t ? "text-white" : "bg-white text-gray-500 hover:bg-gray-100"}`}
              style={activeTab === t ? { background: COLORS.brand } : {}}>
              {t}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Constraint Architecture</h3>
              <div className="flex justify-around">
                <Gauge label="CPI" value={DATA.cpi} />
                <Gauge label="EECC (low=good)" value={DATA.eecc} reverse />
              </div>
              <div className="mt-4 p-3 rounded-lg text-sm text-gray-700" style={{ background: COLORS.light }}>
                <span className="font-semibold">Governance: </span>{DATA.governanceArchetype}
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">APT Profile</h3>
              <Gauge label="Density" value={DATA.aptDensity} />
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Curvature</span><span className="font-semibold">{DATA.aptCurvature}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Coherence</span><span className="font-semibold">{DATA.aptCoherence}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Profile</span><span className="font-semibold text-orange-700">{DATA.aptProfile}</span></div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-3">Status Summary</h3>
              <StatusBadge label="ALITS State" state={DATA.alitsState} />
              <StatusBadge label="EVQR Risk" state={DATA.evqr > 5 ? "Risk" : DATA.evqr > 2 ? "Latent" : "Clear"} />
              <StatusBadge label="P1 Topology Contraction" state={DATA.propositions.P1} />
              <StatusBadge label="P4 Modularisation Opp." state={DATA.propositions.P4} />
            </div>

            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-3">LLM-Era Alignment</h3>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600">EVQR</span>
                <span className="text-2xl font-bold" style={{ color: DATA.evqr > 5 ? COLORS.alert : DATA.evqr > 2 ? COLORS.warning : COLORS.healthy }}>
                  {DATA.evqr.toFixed(1)}:1
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                <div className="h-2 rounded-full" style={{ width: `${Math.min((DATA.evqr / 6) * 100, 100)}%`, background: DATA.evqr > 5 ? COLORS.alert : DATA.evqr > 2 ? COLORS.warning : COLORS.healthy }} />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>0 (clear)</span><span>2 (monitor)</span><span>5+ (paralysis)</span>
              </div>
              <StatusBadge label="P2 Portfolio Distortion" state={DATA.propositions.P2} />
              <StatusBadge label="P6 Exploration Paralysis" state={DATA.propositions.P6} />
            </div>
          </div>
        )}

        {/* Propositions */}
        {activeTab === "propositions" && (
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Proposition Status — P1 through P6</h3>
            {Object.entries(DATA.propositions).map(([p, state]) => {
              const labels = {
                P1: "Constraint Topology Endogeneity — Exploitation drives nonlinear APT contraction",
                P2: "LLM-Induced Legibility Asymmetry — LLMs distort portfolio toward knowledge-intensive adjacencies",
                P3: "Constraint Coupling Paradox — High EECC makes simultaneous explore/exploit structurally destructive",
                P4: "Modularisation Opportunity — Decoupling constraint regimes expands APT without exploitation cost",
                P5: "Adjacent Lock-In Irreversibility — Closed topology requires discontinuous restructuring",
                P6: "LLM-Induced Exploration Paralysis — Option generation outpaces evaluation capacity",
              };
              return (
                <div key={p} className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                  <div>
                    <span className="font-bold text-sm mr-2" style={{ color: COLORS.brand }}>{p}</span>
                    <span className="text-sm text-gray-700">{labels[p]}</span>
                  </div>
                  <span className={`ml-4 shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full ${state === "Active" ? "bg-red-100 text-red-800" : state === "Latent" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-500"}`}>
                    {state}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Portfolio */}
        {activeTab === "portfolio" && (
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-1">Portfolio Quadrant Map</h3>
            <p className="text-xs text-gray-400 mb-4">X = Structural Distance (constraint relaxations required) · Y = Legibility-Adjusted Value</p>
            <div className="relative bg-gray-50 rounded-lg" style={{ height: 340 }}>
              {/* Quadrant labels */}
              <div className="absolute top-2 left-2 text-xs text-green-700 font-semibold opacity-60">Q1: High-Value Near Adjacencies</div>
              <div className="absolute top-2 right-2 text-xs text-blue-700 font-semibold opacity-60 text-right">Q3: Long-Horizon Structural</div>
              <div className="absolute bottom-2 left-2 text-xs text-gray-500 font-semibold opacity-60">Q4: Peripheral Distractions</div>
              <div className="absolute bottom-2 right-2 text-xs text-orange-600 font-semibold opacity-60 text-right">Q2: LLM Opportunity Zone</div>
              {/* Gridlines */}
              <div className="absolute inset-0 border-r border-gray-200" style={{ left: "50%" }} />
              <div className="absolute inset-0 border-b border-gray-200" style={{ top: "50%" }} />
              {/* Dots */}
              {DATA.quadrants.map((q, i) => (
                <div key={i}
                  className="absolute flex items-center justify-center rounded-full text-white text-xs font-bold cursor-pointer hover:scale-110 transition-transform"
                  style={{
                    left: `${(q.x / 5) * 90 + 5}%`,
                    bottom: `${(q.y / 5) * 90 + 5}%`,
                    width: q.size * 20 + 20,
                    height: q.size * 20 + 20,
                    background: COLORS.brand,
                    opacity: 0.85,
                    transform: "translate(-50%, 50%)",
                  }}
                  title={q.label}
                >
                  {i + 1}
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1">
              {DATA.quadrants.map((q, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: COLORS.brand }}>{i + 1}</span>
                  <span>{q.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        {activeTab === "actions" && (
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Priority Interventions</h3>
            {DATA.topInterventions.map((action, i) => (
              <div key={i} className="flex gap-3 p-3 mb-3 rounded-lg" style={{ background: COLORS.light }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: COLORS.brand }}>{i + 1}</div>
                <p className="text-sm text-gray-700 leading-relaxed">{action}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
