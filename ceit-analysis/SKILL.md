---
name: ceit-analysis
description: >
  Run Constraint Ecotone Innovation Theory (CEIT) analysis to diagnose innovation
  possibility spaces and strategic options. Use when analysing strategic
  opportunities, innovation boundaries, integration decisions, cross-functional
  innovation, or merger/transformation scenarios. Trigger on: "ecotone", "closure
  node", "interfacial tension", "transgressive innovation", "CEIT", "boundary
  innovation", "structural holes", or questions like "where should we innovate?",
  "should we integrate X and Y?", "why isn't cross-functional collaboration
  working?", "assess our transformation", "map the opportunity space", "diagnose
  our operating model", or "run a CEIT analysis". Also applies to general questions
  about silos, integration, or digital transformation. Produces React topology
  visualisations, ecotone diagnostics, ranked opportunity architectures, and
  executive-grade strategic direction options.
---

# CEIT Analysis

Diagnose innovation and strategic possibility spaces using Constraint Ecotone
Innovation Theory. Every analysis produces a structural diagnosis, not a
brainstorming list.

## Three Deliverables — Always Produce All Three

1. **Interactive React artifact** (`.jsx`) — Ecotone Topology Map showing
   closure nodes, boundary states, Gε rankings, and hover diagnostics.
   Read `templates/topology-artifact.jsx` for the reference implementation.

2. **CEIT Diagnostic Report** — Markdown analysis with capability pre-screen,
   ecotone assessment table, opportunity architecture, strategic options, and
   evidence/inference/uncertainty separation.

3. **Executive Summary** — 2–4 sentence takeaway and 3–5 sequenced next moves
   suitable for a decision memo.

---

## Workflow

### Step 0: CMET Capability Pre-Screen

Before ecotone analysis, assess the organisation's CMET capability level.
Read `references/cmet-levels.md` for assessment criteria.

Determine:
- Current level (L0/L1/L2/L3)
- Capability ceiling for ecotone innovation
- Transition proximity
- What this means for the analysis

All four levels are formal cause claims about structural configuration
entailments, not efficient cause claims about forces driving transitions.
Never describe what "drives" a transition — describe what the structure entails.

### Step 1: Identify Closure Nodes

Map self-reinforcing constraint configurations. Characterise each across
four dimensions: structural, cognitive, regulatory, procedural.

A closure node is NOT a department — it is the constraint architecture
governing what classes of action are structurally possible.

Read `references/decision-logic.md` for the closure node test:
- Self-reinforcing rules or constraints?
- Consistent logic of action?
- Repeatable inclusion/exclusion patterns?
- Enough stability to shape what is possible?

### Step 2: Map Discontinuities

For each pair of adjacent closures, characterise the Δ vector across all
four dimensions. Identify which dimensions carry the most discontinuity
(the profile shape).

Check for constitutive discontinuities (B3). If bridging the boundary would
destroy legal integrity, audit independence, safety separation, or functional
identity — mark as PROTECTED BOUNDARY. Read `references/decision-logic.md`
for the protected boundary test.

### Step 3: Diagnose Ecotones

For each non-constitutive boundary, assess:
- Dimensionality (Dε): Low / Medium / High
- Permeability (Pε): Low / Medium / High
- Interfacial Tension (τ): Low / Medium / High (relative to τ*)
- Generative Gradient (G∇): Low / Medium / High
- Generative Potential (Gε): Low / Medium / High

Read `references/scoring-rubric.md` for detailed rubric definitions.

Classify state:
- S1 Dormant: discontinuity exists but τ too high or G∇ = 0
- S2 Active: intermediate τ, interactions producing innovation
- S3 Saturated: interaction routine, novelty declining, boundary losing identity
- S4 Collapsed: closures merged, ecotone gone

Read `references/decision-logic.md` for saturation and collapse tests.

### Step 4: Construct Possibility Space

For each active or activatable ecotone, classify opportunities into four
categories:

**Core Optimisation** — within-closure improvements using cross-boundary
information. Achievable at L1.

**Adjacent Opportunity** — cross-boundary value, recognisable from parent
closures. Achievable at L1–L2.

**Transgressive Opportunity** — novel configurations exceeding either parent's
range. Requires L2+ capability. The signature output of high-Gε ecotones.

**No-Go Space** — blocked by constitutive boundaries, impermeability, absent
gradient, or value-destroying integration. Always state explicitly — making
impossibility visible is a diagnostic output.

Identify adjacent possibles and downward causation potential (Law 5).

### Step 5: Synthesise Strategic Directions

Rank ecotones by Gε. Specify activation conditions for dormant ecotones.
Issue integration warnings where initiatives risk pushing τ below τ*.
Connect each opportunity to CMET capability level from Step 0.

Structure output as:
1. Executive Takeaway (2–4 sentences)
2. Capability Assessment (one paragraph)
3. Constraint Topology (with visual)
4. Ecotone Assessment (table)
5. Opportunity Architecture (four categories)
6. Strategic Direction Options (2–4 options with trade-offs)
7. Integration Warnings
8. Activation Levers
9. Downward Causation Outlook
10. Recommended Next Moves (3–5, concrete, assignable)
11. Evidence / Inference / Uncertainty

### Step 6: Render Topology Artifact

Read `templates/topology-artifact.jsx` for the reference implementation.
Follow its structure closely — it handles layout, state colouring,
interactivity, and the legend.

Generate a React component (`.jsx`) showing:
- Closure nodes as styled containers with key constraint characteristics
- Ecotone boundaries as connecting elements with state colouring:
  - S1 Dormant = `#9ca3af` (muted grey)
  - S2 Active = `#0d9488` (teal)
  - S3 Saturated = `#d97706` (amber)
  - S4 Collapsed = `#dc2626` (red, muted)
- Gε encoding via line weight (Low=2, Medium=4, High=6) and glow effect
- Hover: ecotone name, state, all five diagnostic properties, business implication
- Click: highlight the selected ecotone and its parent closures, dim others
- Click background: clear selection
- Professional figure legend explaining all visual encodings

**Claude.ai-specific notes:**
- Output as `.jsx` — renders immediately in Claude.ai's artifact panel
- Use React `useState` for interactivity — no extra libraries needed
- Do NOT import D3, Recharts, or charting libraries. Use raw SVG inside React.
- Keep below ~400 JSX lines for reliable rendering
- Use only Tailwind core utility classes for wrapper styling

For analyses with 4+ ecotones, also produce the dashboard artifact.
Read `templates/ecotone-dashboard.jsx` for the dashboard template.

### Step 7: Self-Check

Before presenting, verify against `references/evaluation-checklist.md`:
- [ ] CMET capability assessed?
- [ ] Closure nodes (not departments) identified?
- [ ] Discontinuities mapped across all four dimensions?
- [ ] Interfacial tension dynamics explained?
- [ ] Optimisation distinguished from transgressive opportunity?
- [ ] No-go spaces identified?
- [ ] Constitutive discontinuities protected?
- [ ] Opportunities connected to capability level?
- [ ] Evidence separated from inference from uncertainty?
- [ ] Topology visual produced?
- [ ] Analysis translated into executive decision options?

If any box is unchecked, revise before presenting.

---

## Handling Different Requests

| User says... | What to do |
|---|---|
| "Analyse where we should innovate" | Full workflow, Steps 0–7 |
| "Should we integrate X and Y?" | Goldilocks diagnostic on τ at that boundary — will integration push toward τ* or below τ*? |
| "Why isn't cross-functional working?" | Diagnose τ, Pε, and G∇ at the relevant ecotone. If τ > τₘₐₓ, no amount of team-building helps. |
| "Map our innovation boundaries" | Closure nodes → discontinuities → ecotones → topology artifact |
| "What opportunities at the X/Y boundary?" | Deep ecotone analysis with full opportunity classification |
| "Assess our transformation" | CMET pre-screen + ecotone network impact analysis |
| "Run a CEIT analysis" | Full workflow, Steps 0–7 |
| "Show me the ecotone map" | Step 6 only if analysis already exists; otherwise full workflow |
| "Compare these two integration options" | Goldilocks diagnostic on both, compare τ impact on affected ecotones |

---

## Hard Guardrails

Never recommend bridging boundaries that preserve:
- Legal privilege
- Audit independence
- Risk assurance independence
- Chinese walls
- Safety-critical control separation
- Fiduciary integrity

Never assume:
- Full integration is always beneficial
- All silos are bad
- Collaboration rhetoric equals ecotone activation
- Every boundary should be softened

Always:
- Diagnose before recommending
- Make impossibility visible
- Separate evidence, inference, uncertainty
- Protect constitutive discontinuities

---

## Reference Files

Read on demand per workflow steps. Do NOT read all files at once.

| File | When to read |
|---|---|
| `references/cmet-levels.md` | Step 0 — capability pre-screen |
| `references/scoring-rubric.md` | Step 3 — ecotone diagnosis |
| `references/decision-logic.md` | Steps 1, 2, 3 — validation tests |
| `references/theory-reference.md` | When deeper theoretical grounding is needed |
| `references/worked-example.md` | For calibration and quality checking |
| `references/evaluation-checklist.md` | Step 7 — self-check |
| `templates/topology-artifact.jsx` | Step 6 — every topology render |
| `templates/ecotone-dashboard.jsx` | Step 6 — when comparing 4+ ecotones |
| `schemas/input-schema.json` | When structured input is provided |
| `schemas/output-schema.json` | When JSON output is requested |

---

## When Things Go Wrong

- **Too few closure nodes:** If only one node can be identified (B1), explain that CEIT requires at least two distinct closures. Offer to help identify whether internal differentiation exists.
- **Everything looks like a department:** Re-examine with the closure node test. Ask: what makes this self-reinforcing? What does it exclude? If it's just an org chart label, it's not a closure node.
- **No clear ecotones:** Check whether discontinuities exist. If the organisation is truly monolithic, this is itself a finding (likely L0 or early L1).
- **All ecotones score the same:** Sharpen the G∇ assessment. Which boundaries face the strongest environmental pressure for cross-boundary solutions? Differentiation usually lives in the gradient.
- **User provides vague input:** Still respond, but clearly flag: closure nodes are provisional, scores are indicative, more evidence needed. Partial diagnosis with explicit uncertainty beats no diagnosis.
- **Artifact too complex:** If 6+ closure nodes produce a dense topology, split into a primary map (highest-Gε ecotones) and a secondary map (supporting boundaries).
