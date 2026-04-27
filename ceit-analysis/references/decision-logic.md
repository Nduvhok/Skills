# CEIT Decision Logic

Use these tests as validation rules during analysis. Every closure node identification, ecotone diagnosis, and state classification should pass the relevant test below.

---

## Closure Node Test

Treat something as a closure node **only if** it has:

1. **Self-reinforcing rules or constraints** — The constraints within the node mutually sustain each other through circular dependency. Removing one would destabilise others.
2. **A consistent logic of action** — The node operates according to an identifiable internal logic that governs what is possible, permissible, and prioritised within it.
3. **Repeatable inclusion/exclusion patterns** — The node systematically includes certain types of information, actors, and actions while excluding others. These patterns are stable and predictable.
4. **Enough stability to shape what is possible** — The configuration persists over time and constrains the adjacent possible within its boundary.

**Not a closure node if:**
- It is merely an organisational chart label (a "department" without a distinct constraint architecture)
- It has no internal self-reinforcement (constraints are imposed externally, not mutually sustaining)
- It is a temporary project team without stable constraint patterns
- It cannot be characterised across at least two of the four constraint dimensions

**Example pass:** "Enterprise Sales" — relationship-led selling (cognitive), quarterly pipeline cadence (procedural), customer data protections (regulatory), decentralised account ownership (structural). All four dimensions are self-reinforcing: the relationship-led cognitive frame sustains the quarterly cadence, which sustains the decentralised structure, which sustains the regulatory posture.

**Example fail:** "The Monday standup team" — a meeting routine, not a self-reinforcing constraint configuration.

---

## Ecotone Test

Treat a boundary as a genuine ecotone **only if** all four conditions hold:

1. **Real discontinuity exists** — There is measurable difference in constraint architecture between adjacent closures across at least one dimension. If the two nodes are essentially identical, there is no ecotone.
2. **Some level of permeability exists** — If Pε = 0 (absolute barrier), no ecotone forms. There must be at least some pathway for constraint flow, even if restricted.
3. **Interaction potential for recombination exists** — The constraints from each side can, at least in principle, come into contact and combine. If they operate in entirely separate domains with no overlap, there is no recombination surface.
4. **A problem or opportunity exists that neither side can solve alone** — G∇ > 0. There must be some environmental demand, competitive pressure, or strategic need that requires cross-boundary solutions.

**Not an ecotone if:**
- There is no meaningful discontinuity (the closures are essentially the same)
- The boundary is absolutely impermeable (Pε = 0) with no workaround
- There is no environmental gradient (no demand for cross-boundary solutions)
- The closures operate in domains so separate that their constraints cannot interact

**Grey zone:** A boundary where G∇ is currently zero but could emerge. This is a *latent* ecotone — structurally present but causally inert. Classify as S1 (Dormant) and note the conditions under which G∇ would activate.

---

## Protected Boundary Test

Mark a discontinuity as **protected** if bridging it would compromise any of the following:

1. **Legal integrity** — Privilege boundaries (attorney-client, legal professional privilege)
2. **Fiduciary independence** — Separation of interests required by governance or regulation
3. **Audit independence** — Boundaries required for assurance credibility (internal audit, external audit, risk assurance)
4. **Safety-critical control separation** — Boundaries preventing common-cause failures in safety-critical systems
5. **Core identity or functional integrity** — Boundaries whose existence is constitutive of the closure's reason for being

**The key question:** If this boundary were eliminated, would the closure on one or both sides lose its functional purpose?

- If **yes** → Protected. No bridge recommendation. Label as: `PROTECTED BOUNDARY — NO BRIDGE RECOMMENDATION`
- If **no** → Non-constitutive. Proceed with ecotone analysis.

**Important nuance:** A boundary can be partially protected. Some dimensions may be constitutive (regulatory separation) while others are not (cognitive or procedural). In these cases, specify which dimensions are protected and which are available for ecotone activation.

**Examples of protected boundaries:**
- Audit function ↔ Management (audit independence is constitutive)
- Legal counsel ↔ Business operations (privilege is constitutive)
- Safety systems ↔ Production systems (separation prevents common-cause failure)
- Chinese wall in investment banking (regulatory requirement)

**Examples of non-constitutive boundaries:**
- Sales ↔ Product development (distinct but bridgeable)
- Finance ↔ Operations (different logics but no constitutive separation required)
- Marketing ↔ Engineering (cognitive gap but no identity-constitutive barrier)

---

## Saturation Test

Mark an ecotone as **saturated (S3)** if:

1. **Cross-boundary interaction has become routine** — What was once novel boundary crossing is now standard operating procedure. Translation costs have dropped significantly.
2. **Novelty is declining** — Recent innovations at this boundary are incremental refinements, not genuinely new combinations. The "low-hanging fruit" has been picked.
3. **Incremental improvement dominates** — The boundary is producing optimisation gains but no longer generating transgressive innovations.
4. **The boundary is losing identity** — The two closures are becoming increasingly similar. Their constraint architectures are converging. It is becoming difficult to specify what makes them distinct.

**Saturation risk indicators:**
- τ is trending toward τₘᵢₙ over time
- Boundary-spanning roles are becoming routine rather than entrepreneurial
- Cross-boundary projects are being absorbed into standard governance
- Language convergence: the two sides are using the same vocabulary

**The strategic question at saturation:** Is the declining novelty acceptable (the ecotone has served its purpose), or does the organisation need to re-differentiate the closures to regenerate transgressive potential?

---

## Collapse Test

Mark an ecotone as **collapsed (S4)** if:

1. **The closures have effectively merged** — The constraint architectures are no longer distinguishable. What were two distinct logics of action is now one.
2. **Productive difference has materially reduced** — The discontinuity that generated the ecotone no longer exists in meaningful form.
3. **Transgressive potential has dropped to near-zero** — The boundary no longer produces innovations with properties exceeding either parent's range.

**Collapse indicators:**
- τ < τₘᵢₙ (below minimum productive tension)
- Single reporting line, single process, single cognitive frame across what were formerly distinct closures
- Innovation at the former boundary is now indistinguishable from within-closure optimisation
- Boundary-spanning roles have been absorbed or eliminated

**The counter-intuitive prediction in action:** If the organisation executed an integration programme that collapsed this ecotone, look for evidence that:
- Cross-functional transgressive innovations declined
- Within-function incremental innovations increased
- The organisation lost the ability to produce certain classes of innovation
- "Synergy" targets were met but novel value creation declined

**Post-collapse recovery:** The ecotone can re-form if:
- An external shock re-establishes discontinuity
- The merged closure develops internal differentiation (a new ecotone forms within what was formerly a single entity)
- A new closure node is introduced that creates fresh discontinuity

---

## Opportunity Classification Rules

For every ecotone, classify each identified opportunity:

### Core Optimisation
- Improvements that stay largely inside existing closure structures
- Uses cross-boundary information to improve within-closure performance
- Does not require closure reconfiguration
- Typically achievable at L1 capability

### Adjacent Opportunity
- Cross-boundary combinations that create useful new value
- Results are recognisable from the parent closures (not radically novel)
- May require moderate boundary modification but not structural overhaul
- Typically achievable at L1–L2 capability

### Transgressive Opportunity
- Novel configurations whose properties exceed the possibility range of either parent closure
- Cannot be predicted from either closure taken alone
- Requires genuine constraint recombination in the superposition zone
- Typically requires L2+ capability
- The signature output of a high-Gε ecotone

### No-Go Space
- Blocked because the discontinuity is constitutive (B3)
- Blocked because permeability is zero (B2)
- Blocked because tension is too high (τ > τₘₐₓ)
- Blocked because generative gradient is absent (B4)
- Blocked because full integration would destroy the productive boundary (Goldilocks violation)
- Must always be stated explicitly — making impossibility visible is a diagnostic output
