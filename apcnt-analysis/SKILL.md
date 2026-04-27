---
name: apcnt-analysis
description: >
  Run APCNT (Adjacent Possible Constraint Navigation Theory) analysis to
  diagnose strategic possibility spaces, constraint architecture health,
  adjacent lock-in risk, and LLM-era exploration alignment. Trigger on:
  "APCNT", "adjacent possible", "constraint topology", "adjacent lock-in",
  "CPI", "EECC", "APT density", "ALITS", "EVQR", "LMCR", or questions like
  "what strategic options do we have?", "are we getting locked in?",
  "where should we explore next?", "is our LLM investment well-directed?",
  "run an APCNT analysis", "map our adjacent possibles", or "diagnose our
  transformation readiness". Also use for questions about why innovation
  stalls, why transformation programmes fail, or how to balance exploration
  and exploitation. Produces a React topology map, APCNT diagnostic report,
  and practitioner action memo.
---

# APCNT Analysis

Diagnose strategic possibility spaces, constraint architecture health, and
LLM-era exploration alignment using Adjacent Possible Constraint Navigation
Theory (APCNT). Every analysis produces a structural topology diagnosis —
not a brainstormed list of options.

## Three Deliverables — Always Produce All Three

1. **Interactive React artifact** — Constraint Topology Map showing APT
   density, CPI heat, EECC coupling, ALITS trajectory, and EVQR status.
   See `templates/topology-artifact.jsx` for the reference implementation.

2. **APCNT Diagnostic Report** — Structured markdown analysis covering all
   six constructs, six propositions tested against the firm's situation,
   and ranked strategic recommendations grounded in structural diagnosis.

3. **Action Memo** — 3–5 sentence executive summary and 3–5 sequenced
   interventions suitable for a board or CEO decision memo.

---

## Workflow

### Step 0: Elicit Minimum Viable Context

Before any analysis, gather:

- **Industry and firm type** (size, business model, sector)
- **Current core strategy** — what does exploitation look like today?
- **Exploration activity** — what are they actually experimenting with?
- **LLM deployment status** — are they using LLMs in strategy work? How?
- **Transformation history** — any recent major pivots, failed initiatives?
- **Presenting symptom** — what specific question or pain point triggered this?

If the user has given substantial context already, extract answers from the
conversation and only ask for what is missing. Do not ask for more than
3 clarifying questions at once.

---

### Step 1: Constraint Architecture Assessment (CPI + EECC)

Score the firm's constraint architecture on two dimensions:

**Constraint Permeability Index (CPI)** — 1 to 5 scale:
- 5: High modularity; exploration and exploitation draw on largely decoupled
  constraint regimes; low coupling density; abundant redundant pathways
- 3: Partial modularity; some structural coupling between exploit and explore
- 1: Deep coupling; high constraint interdependency; transitions are
  structurally costly; modularisation would require discontinuous restructuring

**Exploration-Exploitation Constraint Coupling (EECC)** — 1 to 5 scale:
- 5 (low coupling — good): Exploration draws on separate constraint regime
  from exploitation; contextual ambidexterity viable
- 3 (moderate coupling): Shared constraints create pressure; structural
  ambidexterity required
- 1 (deep coupling — risk): Nearly all exploration draws on same constraints
  as exploitation; simultaneous pursuit is structurally destructive (P3)

Identify the **governance archetype** implied by EECC score:
- EECC 4–5 → Contextual ambidexterity sufficient
- EECC 2–4 → Structural ambidexterity required
- EECC 1–2 → Sequential ambidexterity only (cannot pursue simultaneously)

---

### Step 2: Adjacent Possible Topology (APT) Assessment

Map the firm's APT across three dimensions:

**Density**: How many adjacent states are structurally accessible (high CPI
transitions) given the current constraint architecture?
- Score 1–5: 1 = severely contracted; 5 = rich, multi-pathway topology

**Curvature**: Are adjacent states distributed uniformly in transition cost,
or heavily skewed toward a few cheap options?
- Uniform = higher strategic resilience
- Skewed = risk of topology monoculture

**Coherence**: Do accessible adjacent states cluster around shared enabling
constraints, or are they architecturally independent?
- High coherence → strategic sequencing is tractable
- Low coherence → portfolio management is required

Classify into one of four APT profiles (see `references/apt-profiles.md`):
- **Rich Topology** (density 4–5, curvature uniform)
- **Constrained Topology** (density 2–3, curvature skewed)
- **Monoculture Topology** (density 2–3, coherence very high — lock-in risk)
- **Collapsed Topology** (density 1–2 — ALI may be present)

---

### Step 3: Adjacent Lock-In Assessment (ALITS)

Assess whether the firm is on an ALI trajectory. Classify as one of four
ALI states:

| State | Signal | Intervention |
|---|---|---|
| **Healthy** | CPI stable or improving; APT density maintained | Maintain governance; monitor quarterly |
| **Trajectory** | CPI declining >15% over last 2–3 cycles; APT contracting | Modularisation investment required now |
| **Threshold** | CPI below 40% of baseline; APT density severely contracted | Architectural redesign with exploitation continuity protocol |
| **Closed** | Constraint topology has closed (all constraints mutually dependent, no redundant pathways) | Discontinuous restructuring mandatory — P5 applies |

**Critical rule**: If ALI state is Threshold or Closed, flag this as the
primary finding BEFORE all other analysis. ALI overrides everything else.

---

### Step 4: LLM-Era Assessment (LMCR + EVQR)

Only run this step if the firm is actively deploying LLMs in strategy work.

**LLM Legibility Collapse Ratio (LLCR)**: Estimate the degree to which LLMs
have reduced articulation costs for knowledge-intensive adjacent states.
- High LLCR → P2 risk: exploration portfolio may be drifting toward
  knowledge-intensive adjacencies at the expense of structurally accessible
  high-value but asset-intensive options

**Exploration Volume-Quality Ratio (EVQR)** — estimate from described
pipeline:
- EVQR < 2:1 (options generated : options fully evaluated) → Healthy
- EVQR 2–5:1 → Monitor; P6 exploration paralysis risk emerging
- EVQR > 5:1 → Active P6 state: option generation has outpaced strategic
  evaluation capacity; quality is degrading

**P2 portfolio distortion check**: Ask — is the firm's exploration portfolio
disproportionately concentrated in knowledge-intensive adjacencies (market
analysis, competitor intelligence, scenario planning, knowledge recombination)
vs. asset-intensive ones (capability development, partnerships, M&A,
infrastructure)? LLMs naturally inflate the former; governance must correct.

---

### Step 5: Propositions Test

Map the firm's situation against all six APCNT propositions and identify
which are active (conditions met), latent (conditions approaching), or
inactive (conditions absent):

- **P1** [Topology Contraction]: Is exploitation intensity above the
  constraint-coupling inflection point? Is non-linear APT contraction visible?
- **P2** [LLM Portfolio Distortion]: Is exploration portfolio shifting toward
  knowledge-intensive adjacencies disproportionately?
- **P3** [Constraint Coupling Paradox]: Is high EECC producing symmetric
  degradation of both exploration quality and exploitation performance?
- **P4** [Modularisation Opportunity]: Is deliberate modularisation feasible
  and would it expand APT without exploitation degradation?
- **P5** [ALI Irreversibility]: Is the ALI state Threshold or Closed? Has
  incremental reallocation already failed?
- **P6** [Exploration Paralysis]: Is EVQR > 5:1? Is LLM option generation
  outpacing strategic evaluation?

---

### Step 6: Portfolio Quadrant Map

Place the firm's active exploration investments on the 2×2 portfolio map:

X-axis: **Structural Distance** (number of constraint relaxations required)
Y-axis: **Legibility-Adjusted Strategic Value** (value discounted for LG,
adjusted upward for LMCR impact)

Four quadrants:
1. **High-Value Near Adjacencies** (low distance, high value) — should
   dominate exploitation pipeline; underinvestment here is a primary failure mode
2. **LLM Opportunity Zone** (moderate distance, high LMCR potential) — target
   for near-term LLM-assisted exploration; requires evaluation governance
3. **Long-Horizon Structural Investments** (high distance, high eventual value,
   low LMCR) — requires constraint architecture development before exploration
4. **Peripheral Distractions** (any distance, low adjusted value) — common
   destination for LMCR-distorted portfolios; requires active governance to exit

Flag if the firm's portfolio is over-concentrated in Quadrant 4 (the LMCR
trap) or underinvested in Quadrant 1 (the exploitation neglect trap).

---

### Step 7: Build the Three Deliverables

#### Deliverable 1: React Topology Map

Read `templates/topology-artifact.jsx` and produce an interactive React
visualization showing:
- CPI gauge (1–5 dial)
- EECC coupling indicator with governance archetype label
- APT topology profile with density/curvature/coherence scores
- ALITS state indicator (colour-coded: green/amber/red/critical)
- Active propositions panel (P1–P6 with active/latent/inactive status)
- Portfolio quadrant map with firm's current investments plotted
- EVQR gauge (if LLM-deployed)

Use Tailwind for styling. All state is local (useState). No external API calls.

#### Deliverable 2: APCNT Diagnostic Report

Structure:
1. **Constraint Architecture Profile** — CPI, EECC, governance archetype
2. **Adjacent Possible Topology** — density, curvature, coherence, profile
   classification, and what the topology implies structurally
3. **ALI Assessment** — state classification, trajectory evidence, urgency
4. **LLM-Era Alignment** (if applicable) — LLCR, EVQR, P2/P6 risk flags
5. **Active Propositions** — which of P1–P6 are active and what they imply
6. **Portfolio Architecture** — quadrant map findings and rebalancing required
7. **Ranked Structural Interventions** — 3–5 interventions ordered by urgency,
   each grounded in a specific proposition and construct diagnosis

#### Deliverable 3: Action Memo

Format: 3–5 sentence executive summary + 3–5 sequenced interventions with
owner, timeline, and success indicator. Written for a CEO or Board audience.
No jargon. Every intervention traceable to a diagnostic finding.

---

## Critical Rules

**Formal cause only.** All diagnoses are structural characterisations of
what is possible or impossible given the firm's constraint architecture.
Never state what will happen — only what classes of outcomes are structurally
accessible, necessary, or blocked. Flag efficient-cause slippage immediately.

**ALI overrides everything.** If ALI state is Threshold or Closed, this is
the primary finding. Lead with it. All other analysis is secondary.

**LMCR asymmetry.** Never imply that LLMs remove structural barriers. LLMs
address legibility barriers only. Structural distance (CPI-determined) is
unchanged by LLM deployment.

**Governance archetype follows EECC.** Never recommend contextual ambidexterity
for a high-EECC firm. The structural mechanism (P3) makes simultaneous pursuit
destructive regardless of managerial intent.

**No vanity metrics.** Portfolio Quadrant Map outputs, ALITS classifications,
and intervention priorities are structural, not aspirational. Do not soften
findings to be encouraging.

---

## Reference Files

- `references/apt-profiles.md` — Detailed APT profile descriptions and
  case examples for each of the four topology types
- `references/construct-definitions.md` — Precise definitions of all six
  APCNT constructs with discriminant validity notes
- `references/propositions.md` — Full text of P1–P6 with conditions,
  mechanisms, boundary conditions, and refutation criteria
- `templates/topology-artifact.jsx` — Reference React implementation of
  the Constraint Topology Map artifact
